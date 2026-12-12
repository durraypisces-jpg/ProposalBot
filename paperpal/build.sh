#!/bin/sh
# Builds PaperPal.html from the parts in src/
# jsPDF (MIT licence, see src/vendor/jspdf-LICENSE.txt) is included so PDF download works offline.
cd "$(dirname "$0")"
{
  cat src/head.html
  printf '<script>/* jsPDF 2.5.1 - MIT licence - https://github.com/parallax/jsPDF */\n'
  cat src/vendor/jspdf.umd.min.js
  printf '\n</script>\n<script>\n'
  cat src/logic.js src/app.js
} > PaperPal.html
echo "Built PaperPal.html"
