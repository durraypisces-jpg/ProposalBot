# PaperPal – The AI Worksheet Maker

A worksheet maker for Grades 1–8. Pick a grade, subject, topic and level, and PaperPal builds
multiple-choice, fill-in-the-blank and short-answer questions with an answer sheet.

## How to use

1. Download `PaperPal.html` and double-click it. It opens in any web browser (Chrome, Edge, Firefox).
2. Choose the grade, subject, topic, level and number of questions.
3. Save or print it:
   - **Download Word file** saves a real Word `.docx` file (opens in Word, Google Docs and LibreOffice).
   - **Download PDF** has three choices: **Worksheet + answers**, **Worksheet only** or **Answers only**.
   - **Print worksheet** prints it straight away.

It works offline. Only the fonts need the Internet; without it, the page uses the computer's own fonts.

## What's inside

- 7 subjects: Science, English, Maths, Geography, History, Computer, Islamic Studies
- At least 2 topics per subject in every grade
- Maths questions are made with new numbers every time
- Optional answer sheet on its own page

## For developers

`PaperPal.html` is built from the files in `src/`:

- `src/head.html` – page layout and styles
- `src/logic.js` – question bank and worksheet builder
- `src/app.js` – the screen, buttons, Word and PDF downloads
- `src/vendor/jspdf.umd.min.js` – the jsPDF library (MIT licence, see `src/vendor/jspdf-LICENSE.txt`), built in so PDF download works offline

After changing a file in `src/`, run `./build.sh` to rebuild `PaperPal.html`.
