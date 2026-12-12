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

# Web version for a claude.ai Artifact link: same app, without the outer page tags
# (the Artifact host adds them) and with a short search description.
python3 - <<'PY'
import re
s = open('PaperPal.html', encoding='utf-8').read()
s = re.sub(r'<!doctype html>\s*<html[^>]*>\s*<head>\s*<meta charset="utf-8">\s*<meta name="viewport"[^>]*>\s*', '', s, count=1)
s = s.replace('<title>PaperPal – AI Worksheet Maker</title>', '<title>PaperPal AI Worksheet Maker</title>', 1)
s = s.replace('</title>', '</title>\n<meta name="claude:search" content="PaperPal is a worksheet maker for Grades 1 to 8. Pick a grade, subject, topic and difficulty, and it builds multiple-choice, fill-in-the-blank and short-answer questions with an optional answer sheet. Download the worksheet as a Word or PDF file. A printable practice sheet and quiz generator.">', 1)
s = s.replace('</head>\n<body>\n', '', 1)
s = s.replace('</body>\n</html>', '')
open('PaperPal-web.html', 'w', encoding='utf-8').write(s)
PY
echo "Built PaperPal-web.html"

# Hugging Face Space (static): the app is the Space's index.html
cp PaperPal.html hf-space/index.html
echo "Built hf-space/index.html"

# Hugging Face Space (Python / Gradio): refresh the question bank for app.py
node tools/dump_bank.js hf-python/question_bank.json
