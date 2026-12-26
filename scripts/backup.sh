#!/usr/bin/env bash
# Nightly backup, run by pawlabs-backup.timer (deploy/systemd/).
#
#   1. Dump the database to /var/backups/pawlabs/nightly/db-<stamp>.dump
#   2. Prove the dump restores: load it into a scratch database, compare the
#      breed and comparison counts with the live database, drop the scratch.
#   3. Once a week (or when none exists from the last 7 days), archive the
#      CMS images to media-<stamp>.tar.
#   4. Copy today's files off this server: to S3 if BACKUP_S3_* is set in
#      cms/.env (see scripts/s3-upload.py), and to Google Drive if the rclone
#      remote "pawlabs-gdrive" exists (see COMMANDS.md). Not encrypted.
#   5. Keep 14 days of database dumps and the 2 newest image archives, here
#      and on Google Drive.
#   6. Warn if the disk is more than 85% full. On its own this sends a disk
#      warning and the unit still succeeds, because the backup itself is fine.
#
# Any problem is emailed through scripts/notify.sh and makes the unit fail.
# The hand-made dumps in /var/backups/pawlabs are not touched.
set -uo pipefail
umask 077

ROOT="${PAWLABS_ROOT:-/srv/pet}"
ENV_FILE="$ROOT/cms/.env"
DEST=/var/backups/pawlabs/nightly
KEEP_DAYS=14
SCRATCH_DB=pawlabs_restore_test
STAMP=$(date -u +%Y%m%d-%H%M)
PROBLEMS=()

say() { echo "$(date -Is)  $*"; }
problem() { say "PROBLEM: $*"; PROBLEMS+=("$*"); }
env_get() { grep -E "^$1=" "$ENV_FILE" 2>/dev/null | tail -1 | cut -d= -f2- | tr -d '"'"'"' \r'; }

mkdir -p "$DEST" && chmod 700 "$DEST"
URI=$(env_get DATABASE_URI)
[[ -n "$URI" ]] || { problem "DATABASE_URI missing from $ENV_FILE"; }

# 1. Database dump
DB_FILE="$DEST/db-$STAMP.dump"
if [[ -n "$URI" ]]; then
  if pg_dump "$URI" -Fc -f "$DB_FILE.part" && mv "$DB_FILE.part" "$DB_FILE"; then
    say "database dumped: $DB_FILE ($(du -h "$DB_FILE" | cut -f1))"
  else
    rm -f "$DB_FILE.part"; DB_FILE=""
    problem "pg_dump failed"
  fi
else
  DB_FILE=""
fi

# 2. Restore test
if [[ -n "$DB_FILE" ]]; then
  pg() { runuser -u postgres -- "$@"; }
  pg dropdb --if-exists "$SCRATCH_DB" >/dev/null 2>&1
  if pg createdb "$SCRATCH_DB" && pg pg_restore --no-owner --no-privileges -d "$SCRATCH_DB" <"$DB_FILE" 2>/tmp/pawlabs-restore.err; then
    Q="select (select count(*) from breeds)||'/'||(select count(*) from comparisons)"
    LIVE=$(psql "$URI" -At -c "$Q" 2>/dev/null)
    RESTORED=$(pg psql -d "$SCRATCH_DB" -At -c "$Q" 2>/dev/null)
    if [[ -n "$RESTORED" && "$RESTORED" == "$LIVE" ]]; then
      say "restore test passed: breeds/comparisons $RESTORED"
    else
      problem "restore test: restored breeds/comparisons '$RESTORED', live '$LIVE'"
    fi
  else
    problem "restore test: the dump did not load ($(head -c 300 /tmp/pawlabs-restore.err 2>/dev/null))"
  fi
  pg dropdb --if-exists "$SCRATCH_DB" >/dev/null 2>&1
  rm -f /tmp/pawlabs-restore.err
fi

# 3. Images, weekly
MEDIA_FILE=""
if [[ "$(date -u +%u)" == 7 ]] || [[ -z "$(find "$DEST" -name 'media-*.tar' -mtime -7 2>/dev/null)" ]]; then
  MEDIA_FILE="$DEST/media-$STAMP.tar"
  if tar -cf "$MEDIA_FILE.part" -C "$ROOT/cms" media && mv "$MEDIA_FILE.part" "$MEDIA_FILE"; then
    say "images archived: $MEDIA_FILE ($(du -h "$MEDIA_FILE" | cut -f1))"
  else
    rm -f "$MEDIA_FILE.part"; MEDIA_FILE=""
    problem "image archive failed"
  fi
fi

# 4. Off-site copy
if [[ -n "$(env_get BACKUP_S3_BUCKET)" ]]; then
  export BACKUP_S3_ENDPOINT BACKUP_S3_REGION BACKUP_S3_BUCKET BACKUP_S3_ACCESS_KEY BACKUP_S3_SECRET_KEY
  BACKUP_S3_ENDPOINT=$(env_get BACKUP_S3_ENDPOINT)
  BACKUP_S3_REGION=$(env_get BACKUP_S3_REGION)
  BACKUP_S3_BUCKET=$(env_get BACKUP_S3_BUCKET)
  BACKUP_S3_ACCESS_KEY=$(env_get BACKUP_S3_ACCESS_KEY)
  BACKUP_S3_SECRET_KEY=$(env_get BACKUP_S3_SECRET_KEY)
  for F in "$DB_FILE" "$MEDIA_FILE"; do
    [[ -n "$F" ]] || continue
    if OUT=$(python3 -I "$ROOT/scripts/s3-upload.py" "$F" "pawlabs/$(basename "$F")" 2>&1); then
      say "$OUT"
    else
      problem "off-site copy of $(basename "$F") failed: $OUT"
    fi
  done
else
  say "off-site copy skipped: BACKUP_S3_BUCKET not set in cms/.env"
fi

# 4b. Off-site copy to Google Drive, through rclone (set up once by hand, see COMMANDS.md)
GDRIVE_REMOTE=pawlabs-gdrive
GDRIVE_DIR="PawLabs backups"
RCLONE_CONF="${PAWLABS_RCLONE_CONF:-/root/.config/rclone/rclone.conf}"
rc() { rclone --config "$RCLONE_CONF" "$@"; }
if command -v rclone >/dev/null && rc listremotes 2>/dev/null | grep -qx "$GDRIVE_REMOTE:"; then
  R="$GDRIVE_REMOTE:$GDRIVE_DIR"
  for F in "$DB_FILE" "$MEDIA_FILE"; do
    [[ -n "$F" ]] || continue
    if OUT=$(rc copyto "$F" "$R/$(basename "$F")" 2>&1); then
      say "copied to Google Drive: $GDRIVE_DIR/$(basename "$F")"
    else
      problem "Google Drive copy of $(basename "$F") failed: $(tail -3 <<<"$OUT")"
    fi
  done
  # Same retention as on this server. Drive keeps deleted files in its trash for 30 days.
  if OUT=$(rc delete "$R" --include 'db-*.dump' --min-age "${KEEP_DAYS}d" -v 2>&1); then
    grep -oP 'db-\S+\.dump(?=: Deleted)' <<<"$OUT" | sed 's/^/removed old Google Drive copy /'
  else
    problem "Google Drive cleanup failed: $(tail -3 <<<"$OUT")"
  fi
  rc lsf "$R" --include 'media-*.tar' 2>/dev/null | sort | head -n -2 | while read -r OLD; do
    rc deletefile "$R/$OLD" && echo "removed old Google Drive copy $OLD"
  done
else
  say "Google Drive copy skipped: no rclone remote '$GDRIVE_REMOTE' in $RCLONE_CONF"
fi

# 5. Retention (only files this script made, only in $DEST)
find "$DEST" -maxdepth 1 -name 'db-*.dump' -mtime +$((KEEP_DAYS - 1)) -print -delete | sed 's/^/removed old /'
ls -1t "$DEST"/media-*.tar 2>/dev/null | tail -n +3 | while read -r OLD; do rm -f "$OLD" && echo "removed old $OLD"; done

# 6. Disk space
USED=$(df --output=pcent / | tail -1 | tr -dc '0-9')
if (( USED > 85 )) && (( ${#PROBLEMS[@]} == 0 )); then
  say "WARNING: disk / is ${USED}% full"
  printf 'The nightly backup on %s worked, but the disk is %s%% full. Free some space before it fills up.\n' "$(hostname)" "$USED" \
    | "$ROOT/scripts/notify.sh" "PawLabs disk is ${USED}% full (backup OK)" -
elif (( USED > 85 )); then
  problem "disk / is ${USED}% full"
else
  say "disk / ${USED}% used"
fi

if (( ${#PROBLEMS[@]} )); then
  printf 'The nightly backup on %s found problems:\n\n%s\n\nSee: journalctl -u pawlabs-backup\n' \
    "$(hostname)" "$(printf -- '- %s\n' "${PROBLEMS[@]}")" \
    | "$ROOT/scripts/notify.sh" "PawLabs backup FAILED" -
  exit 1
fi
say "backup finished"
