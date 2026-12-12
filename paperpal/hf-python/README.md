---
title: PaperPal AI Worksheet Maker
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

PaperPal makes practice worksheets for Grades 1–8.

1. Pick a **grade**, **subject**, **topic** and **difficulty** (Easy, Medium or Hard).
2. Choose how many **MCQs**, **fill-in-the-blanks** and **short-answer** questions you want.
3. Choose whether you want an **answer sheet**.
4. Click **Make my worksheet**, then **Download Word file** or **Download PDF**.

Subjects: Science, English, Geography, Maths, History, Computer and Islamic Studies.
Every click makes a new mix: questions and MCQ options are shuffled, and the questions
closest to your chosen difficulty are picked first.

## Files

| File | What it does |
|---|---|
| `app.py` | The app: picks questions, shows the worksheet, makes the Word and PDF files |
| `question_bank.json` | All the questions, with their grade range and difficulty level |
| `requirements.txt` | Extra Python libraries: python-docx (Word) and fpdf2 (PDF) |

Built for an AI-in-Education project competition.
