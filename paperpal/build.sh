#!/bin/sh
# Builds PaperPal.html from the parts in src/
cd "$(dirname "$0")"
cat src/head.html src/logic.js src/app.js > PaperPal.html
echo "Built PaperPal.html"
