#!/usr/bin/env bash
# Send a short operations email through Brevo's transactional API.
#
#   scripts/notify.sh "<subject>" [<body file or ->]
#
# Reads from cms/.env:
#   BREVO_API_KEY  already there for the newsletter
#   ALERT_EMAIL    who gets the email; if unset, nothing is sent
#   ALERT_FROM     a sender address verified in Brevo; defaults to ALERT_EMAIL
#
# Never fails the caller: a missing setting or a Brevo error is printed and
# the script exits 0, so an alert problem cannot break a deploy or a backup.
set -uo pipefail

ROOT="${PAWLABS_ROOT:-/srv/pet}"
ENV_FILE="$ROOT/cms/.env"
SUBJECT="${1:-PawLabs notice}"
BODY_SRC="${2:--}"

env_get() { grep -E "^$1=" "$ENV_FILE" 2>/dev/null | tail -1 | cut -d= -f2- | tr -d '"'"'"' \r'; }

KEY=$(env_get BREVO_API_KEY)
TO=$(env_get ALERT_EMAIL)
FROM=$(env_get ALERT_FROM)
FROM="${FROM:-$TO}"

if [[ -z "$TO" ]]; then
  echo "notify: ALERT_EMAIL not set in $ENV_FILE, email skipped: $SUBJECT"
  exit 0
fi
if [[ -z "$KEY" ]]; then
  echo "notify: BREVO_API_KEY not set, email skipped: $SUBJECT"
  exit 0
fi

if [[ "$BODY_SRC" == "-" ]]; then BODY=$(cat); else BODY=$(cat "$BODY_SRC" 2>/dev/null); fi

PAYLOAD=$(SUBJECT="$SUBJECT" BODY="$BODY" TO="$TO" FROM="$FROM" python3 -c '
import json, os
print(json.dumps({
  "sender": {"name": "PawLabs server", "email": os.environ["FROM"]},
  "to": [{"email": os.environ["TO"]}],
  "subject": os.environ["SUBJECT"],
  "textContent": os.environ["BODY"] or os.environ["SUBJECT"],
}))')

CODE=$(curl -sS -o /tmp/pawlabs-notify.out -w '%{http_code}' --max-time 20 \
  -X POST https://api.brevo.com/v3/smtp/email \
  -H "api-key: $KEY" -H 'Content-Type: application/json' -H 'Accept: application/json' \
  -d "$PAYLOAD" 2>&1)
if [[ "$CODE" == 2* ]]; then
  echo "notify: sent \"$SUBJECT\""
else
  echo "notify: Brevo answered $CODE: $(head -c 300 /tmp/pawlabs-notify.out 2>/dev/null)"
fi
rm -f /tmp/pawlabs-notify.out
exit 0
