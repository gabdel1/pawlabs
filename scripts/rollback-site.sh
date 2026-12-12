#!/usr/bin/env bash
# Put the previous build back live: swaps /srv/pet/dist and /srv/pet/dist-prev.
# Running it twice swaps them back again. Nginx serves the folder directly,
# so no reload is needed. Search engines are not told; the next nightly run
# rebuilds from the CMS, so unpublish or fix the bad content there first.
set -euo pipefail
ROOT="${PAWLABS_ROOT:-/srv/pet}"
cd "$ROOT"
[[ -f dist-prev/index.html ]] || { echo "No previous build in $ROOT/dist-prev, nothing to roll back to."; exit 1; }
echo "live now:  $(stat -c %y dist/index.html | cut -c1-16)"
echo "previous:  $(stat -c %y dist-prev/index.html | cut -c1-16)"
mv dist dist-swap && mv dist-prev dist && mv dist-swap dist-prev
echo "Swapped. Live build is from $(stat -c %y dist/index.html | cut -c1-16); the other is in dist-prev."
