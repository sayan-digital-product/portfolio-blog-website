#!/bin/sh
# Regenerate the downloadable resume PDF from resume.html.
cd "$(dirname "$0")/../.." || exit 1
"${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}" --headless=new --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=8000 --print-to-pdf="$PWD/public/Sayan_Banerjee_Resume.pdf" "file://$PWD/scripts/resume/resume.html"
