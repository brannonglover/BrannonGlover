#!/bin/sh
# Rebuild public/Brannon-Glover-Resume.pdf from resume/resume.html with headless Chrome.
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PROFILE="$(mktemp -d)"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --user-data-dir="$PROFILE" \
  --print-to-pdf="public/Brannon-Glover-Resume.pdf" \
  "file://$PWD/resume/resume.html" 2>/dev/null
rm -rf "$PROFILE"
echo "Wrote public/Brannon-Glover-Resume.pdf"
