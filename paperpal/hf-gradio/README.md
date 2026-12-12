---
title: PaperPal Worksheet
emoji: 📝
colorFrom: yellow
colorTo: green
sdk: gradio
sdk_version: 5.50.0
app_file: app.py
pinned: false
license: mit
short_description: Make Grade 1-8 worksheets and download them as Word or PDF
---

# PaperPal – The AI Worksheet Maker

A Gradio app that shows the PaperPal page (`index.html`) full-screen.
Pick a grade, subject, topic and difficulty, choose an answer sheet, then download
the worksheet as a Word or PDF file, or print it.

`app.py` uses `index.html` if it is uploaded next to it; otherwise it fetches it
from the `Durrayshahwar/PaperPal` Space when it starts.
