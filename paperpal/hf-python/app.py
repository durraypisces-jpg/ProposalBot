"""
PaperPal - The AI Worksheet Maker
=================================
Pick a grade, subject, topic and difficulty. PaperPal builds a practice
worksheet with multiple-choice, fill-in-the-blank and short-answer questions,
plus an answer sheet if you want one. Download it as a Word or PDF file.

How it works
------------
1. question_bank.json holds the questions for 7 subjects and Grades 1-8.
   Each question has a difficulty level (1 = Easy, 2 = Medium, 3 = Hard).
2. When you click "Make my worksheet", PaperPal picks questions for your
   topic, puts the ones closest to your level first, and shuffles them.
   The MCQ options are shuffled too, so every worksheet is different.
3. The worksheet is shown on screen and saved as Word (.docx) and PDF files.

Libraries: gradio (the web page), python-docx (Word), fpdf2 (PDF).
"""

import json
import random
import tempfile
from pathlib import Path

import gradio as gr
from docx import Document
from docx.enum.text import WD_BREAK
from docx.shared import Pt, RGBColor
from fpdf import FPDF

# Hugging Face "ZeroGPU" Spaces (the default on a Pro account) only start if the
# app has a @spaces.GPU function. PaperPal doesn't need a GPU, so this small
# function is never called. It just lets the Space start.
try:
    import spaces

    @spaces.GPU
    def gpu_check():
        return "PaperPal runs on the CPU"
except ImportError:
    spaces = None

# ---------------------------------------------------------------------------
# 1. Load the question bank
# ---------------------------------------------------------------------------
HERE = Path(__file__).parent
with open(HERE / "question_bank.json", encoding="utf-8") as f:
    DATA = json.load(f)

BANK = DATA["subjects"]          # subject -> topic -> questions
COLORS = DATA["colors"]          # subject -> colour, e.g. "#0F766E"
SUBJECTS = list(BANK.keys())
GRADES = [str(g) for g in range(1, 9)]
LEVELS = {"Easy": 1, "Medium": 2, "Hard": 3}
LETTERS = ["a", "b", "c", "d"]
MAX_PER_SECTION = 10


def topics_for(subject, grade):
    """All the topics of a subject that suit this grade."""
    grade = int(grade)
    return [name for name, t in BANK[subject].items()
            if t["grades"][0] <= grade <= t["grades"][1]]


# ---------------------------------------------------------------------------
# 2. Build the worksheet
# ---------------------------------------------------------------------------
def get_questions(subject, topic, grade, level):
    """Returns three lists of questions: mcq, fib (fill in the blanks), short."""
    t = BANK[subject][topic]
    if "maths_pool" in t:
        # Maths questions were made by number generators for every grade and level
        return t["maths_pool"][str(grade)][str(level)]
    return {"mcq": t["mcq"], "fib": t["fib"], "short": t["short"]}


def pick(questions, how_many, level, rng):
    """Shuffle the questions, then put the ones nearest the chosen level first."""
    mixed = questions[:]
    rng.shuffle(mixed)
    mixed.sort(key=lambda q: abs(q.get("level", level) - level))  # sort keeps the shuffle for ties
    return mixed[:how_many]


def build_worksheet(subject, topic, grade, level_name, n_mcq, n_fib, n_short, seed):
    rng = random.Random(seed)
    level = LEVELS[level_name]
    qs = get_questions(subject, topic, grade, level)

    mcq = []
    for i, q in enumerate(pick(qs["mcq"], int(n_mcq), level, rng), start=1):
        options = [q["answer"]] + q["wrong"]
        rng.shuffle(options)
        mcq.append({"n": i, "q": q["q"], "options": options,
                    "answer": q["answer"], "key": LETTERS[options.index(q["answer"])]})

    fib = [{"n": i, "q": q["q"].replace("___", "______________"), "answer": q["answer"]}
           for i, q in enumerate(pick(qs["fib"], int(n_fib), level, rng), start=1)]

    short = [{"n": i, "q": q["q"], "answer": q["answer"]}
             for i, q in enumerate(pick(qs["short"], int(n_short), level, rng), start=1)]

    return {
        "subject": subject, "topic": topic, "grade": grade, "level": level_name,
        "title": f"{topic} – Practice Worksheet",
        "tag": f"{subject} · Grade {grade} · {level_name}",
        "total": len(mcq) + len(fib) + 3 * len(short),   # short answers are 3 marks each
        "mcq": mcq, "fib": fib, "short": short,
    }


SECTION_A = ("Section A · Multiple choice", "Circle the correct answer. (1 mark each)")
SECTION_B = ("Section B · Fill in the blanks", "Write the missing word or number. (1 mark each)")
SECTION_C = ("Section C · Short answers", "Answer in 2–3 sentences or show your working. (3 marks each)")


def answer_lines(ws):
    """The answer sheet as (section, list of lines)."""
    return [
        ("Section A", [f"{q['n']}. ({q['key']}) {q['answer']}" for q in ws["mcq"]]),
        ("Section B", [f"{q['n']}. {q['answer']}" for q in ws["fib"]]),
        ("Section C", [f"{q['n']}. {q['answer']}" for q in ws["short"]]),
    ]


# ---------------------------------------------------------------------------
# 3. Show the worksheet on the page (HTML)
# ---------------------------------------------------------------------------
def esc(text):
    return (str(text).replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;"))


def worksheet_html(ws, with_key):
    c = COLORS[ws["subject"]]
    h = [f'<div class="sheet" style="--c:{c}">',
         f'<div class="tag">{esc(ws["tag"])}</div><h2>{esc(ws["title"])}</h2>',
         f'<div class="namebar">Name: ____________ &nbsp; Date: ________ &nbsp; Score: ____ / {ws["total"]}</div>']

    def heading(sec):
        h.append(f'<h3>{sec[0]}</h3><div class="note">{sec[1]}</div>')

    if ws["mcq"]:
        heading(SECTION_A)
        for q in ws["mcq"]:
            opts = "".join(f"<span>({l}) {esc(o)}</span>" for l, o in zip(LETTERS, q["options"]))
            h.append(f'<p><b>{q["n"]}.</b> {esc(q["q"])}</p><div class="opts">{opts}</div>')
    if ws["fib"]:
        heading(SECTION_B)
        for q in ws["fib"]:
            h.append(f'<p><b>{q["n"]}.</b> {esc(q["q"])}</p>')
    if ws["short"]:
        heading(SECTION_C)
        for q in ws["short"]:
            h.append(f'<p><b>{q["n"]}.</b> {esc(q["q"])}</p><div class="line"></div><div class="line"></div>')
    if with_key:
        h.append('<div class="key"><h3>Answer sheet</h3>')
        for name, lines in answer_lines(ws):
            if lines:
                h.append(f"<b>{name}</b><br>" + "<br>".join(esc(x) for x in lines) + "<br><br>")
        h.append("</div>")
    if ws["total"] == 0:
        h.append("<p>Add at least one question.</p>")
    h.append("</div>")
    return "".join(h)


# ---------------------------------------------------------------------------
# 4. Word file (.docx)
# ---------------------------------------------------------------------------
def rgb(hex_colour):
    hex_colour = hex_colour.lstrip("#")
    return RGBColor(int(hex_colour[0:2], 16), int(hex_colour[2:4], 16), int(hex_colour[4:6], 16))


def make_docx(ws, with_key, path):
    colour = rgb(COLORS[ws["subject"]])
    grey = RGBColor(0x53, 0x5C, 0x70)
    doc = Document()
    doc.styles["Normal"].font.name = "Calibri"
    doc.styles["Normal"].font.size = Pt(12)

    def para(text, bold=False, size=None, color=None, space_before=0, space_after=4):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(space_before)
        p.paragraph_format.space_after = Pt(space_after)
        run = p.add_run(text)
        run.bold = bold
        if size:
            run.font.size = Pt(size)
        if color:
            run.font.color.rgb = color
        return p

    def question(n, text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.space_after = Pt(2)
        p.add_run(f"{n}. ").bold = True
        p.add_run(text)

    para(ws["tag"], bold=True, size=10, color=colour)
    para(ws["title"], bold=True, size=20, space_after=6)
    para(f"Name: ____________________   Date: ____________   Score: ______ / {ws['total']}", space_after=10)

    def heading(sec):
        para(sec[0], bold=True, size=14, color=colour, space_before=12, space_after=0)
        para(sec[1], size=10, color=grey, space_after=4)

    if ws["mcq"]:
        heading(SECTION_A)
        for q in ws["mcq"]:
            question(q["n"], q["q"])
            o = [f"({l}) {t}" for l, t in zip(LETTERS, q["options"])]
            para(f"      {o[0]:<38}{o[1]}", space_after=0)
            para(f"      {o[2]:<38}{o[3]}")
    if ws["fib"]:
        heading(SECTION_B)
        for q in ws["fib"]:
            question(q["n"], q["q"])
    if ws["short"]:
        heading(SECTION_C)
        for q in ws["short"]:
            question(q["n"], q["q"])
            for _ in range(3):
                para("_" * 62, color=RGBColor(0x9A, 0xA1, 0xB2), space_before=6)
    if with_key:
        doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
        para("Answer sheet", bold=True, size=20, color=colour, space_after=0)
        para(ws["title"], size=10, color=grey, space_after=8)
        for name, lines in answer_lines(ws):
            if lines:
                para(name, bold=True, size=13, color=colour, space_before=8)
                for line in lines:
                    para(line, space_after=2)
    para("Made with PaperPal – The AI Worksheet Maker", size=9, color=grey, space_before=20)
    doc.save(path)


# ---------------------------------------------------------------------------
# 5. PDF file
# ---------------------------------------------------------------------------
def pdf_text(text):
    """The built-in PDF fonts only know Western letters, so swap a few symbols."""
    for old, new in {"−": "-", "–": "-", "—": "-", "→": "->", "√": "sqrt ", "…": "..."}.items():
        text = text.replace(old, new)
    return text.encode("latin-1", "replace").decode("latin-1")


def make_pdf(ws, with_key, path):
    r, g, b = (int(COLORS[ws["subject"]].lstrip("#")[i:i + 2], 16) for i in (0, 2, 4))
    pdf = FPDF(format="A4")
    pdf.set_margins(18, 18, 18)
    pdf.set_auto_page_break(True, margin=18)
    pdf.add_page()
    width = pdf.epw   # the width we can write in

    def write(text, size=11, style="", color=(22, 32, 58), h=6, gap=0):
        pdf.set_font("Helvetica", style, size)
        pdf.set_text_color(*color)
        pdf.multi_cell(width, h, pdf_text(text), new_x="LMARGIN", new_y="NEXT")
        pdf.ln(gap)

    write(ws["tag"], 9, "B", (r, g, b))
    write(ws["title"], 18, "B", h=9, gap=2)
    write(f"Name: ____________________   Date: ____________   Score: ______ / {ws['total']}", gap=3)

    def heading(sec):
        pdf.ln(3)
        write(sec[0], 13, "B", (r, g, b), h=7)
        write(sec[1], 9, "", (83, 92, 112), gap=1)

    if ws["mcq"]:
        heading(SECTION_A)
        for q in ws["mcq"]:
            write(f"{q['n']}. {q['q']}", style="", gap=0.5)
            o = [pdf_text(f"({l}) {t}") for l, t in zip(LETTERS, q["options"])]
            pdf.set_font("Helvetica", "", 10.5)
            for left, right in ((o[0], o[1]), (o[2], o[3])):
                pdf.set_x(24)
                pdf.cell((width - 6) / 2, 5.5, left)
                pdf.cell((width - 6) / 2, 5.5, right, new_x="LMARGIN", new_y="NEXT")
            pdf.ln(2)
    if ws["fib"]:
        heading(SECTION_B)
        for q in ws["fib"]:
            write(f"{q['n']}. {q['q']}", gap=2)
    if ws["short"]:
        heading(SECTION_C)
        for q in ws["short"]:
            write(f"{q['n']}. {q['q']}", gap=1)
            pdf.set_draw_color(180, 186, 200)
            for _ in range(3):
                pdf.ln(7)
                pdf.line(18, pdf.get_y(), 18 + width, pdf.get_y())
            pdf.ln(4)
    if with_key:
        pdf.add_page()
        write("Answer sheet", 18, "B", (r, g, b), h=9)
        write(ws["title"], 9, "", (83, 92, 112), gap=3)
        for name, lines in answer_lines(ws):
            if lines:
                write(name, 12, "B", (r, g, b), h=7)
                for line in lines:
                    write(line, 10.5, h=5.5)
                pdf.ln(2)
    pdf.output(path)


# ---------------------------------------------------------------------------
# 6. Connect the buttons
# ---------------------------------------------------------------------------
def make_worksheet(subject, grade, topic, level, n_mcq, n_fib, n_short, answer_sheet):
    if topic not in topics_for(subject, grade):
        topic = topics_for(subject, grade)[0]
    seed = random.randint(1000, 9999)
    with_key = answer_sheet == "Yes"
    ws = build_worksheet(subject, topic, grade, level, n_mcq, n_fib, n_short, seed)

    folder = Path(tempfile.mkdtemp())
    name = f"PaperPal {subject} {topic} Grade {grade}".replace("&", "and").replace("/", "-")
    docx_path, pdf_path = folder / f"{name}.docx", folder / f"{name}.pdf"
    make_docx(ws, with_key, docx_path)
    make_pdf(ws, with_key, pdf_path)
    return (worksheet_html(ws, with_key),
            gr.DownloadButton(value=str(docx_path), interactive=ws["total"] > 0),
            gr.DownloadButton(value=str(pdf_path), interactive=ws["total"] > 0))


def update_topics(subject, grade):
    choices = topics_for(subject, grade)
    return gr.Dropdown(choices=choices, value=choices[0])


CSS = """
.gradio-container {max-width: 1240px !important}
#header {background: linear-gradient(120deg,#0F766E,#4338CA); color:#fff; border-radius:18px; padding:18px 22px}
#header h1 {margin:0; font-size:34px; color:#fff} #header p {margin:4px 0 0; color:#fff; opacity:.92}
.sheet {background:#fff; color:#16203A; border-radius:14px; padding:26px 30px; border:2px solid var(--c); font-size:15px}
.sheet h2 {margin:2px 0 6px; color:#16203A} .sheet h3 {color:var(--c); margin:18px 0 2px}
.sheet .tag {color:var(--c); font-weight:700; font-size:13px}
.sheet .namebar {border-bottom:2px solid var(--c); padding-bottom:8px; margin-bottom:6px}
.sheet .note {color:#535C70; font-size:13px} .sheet p {margin:10px 0 4px}
.sheet .opts {display:grid; grid-template-columns:1fr 1fr; gap:2px 16px; padding-left:22px}
.sheet .line {border-bottom:1px solid #B4BAC8; height:26px}
.sheet .key {margin-top:24px; border-top:3px dashed var(--c); padding-top:8px}
"""

THEME = gr.themes.Soft(primary_hue="amber", secondary_hue="teal")
# Gradio 6 takes the colours and styles in launch(); Gradio 5 takes them in Blocks()
GRADIO_6 = int(gr.__version__.split(".")[0]) >= 6
STYLE = {"css": CSS, "theme": THEME}

with gr.Blocks(title="PaperPal – AI Worksheet Maker", **({} if GRADIO_6 else STYLE)) as demo:
    gr.HTML('<div id="header"><h1>📝 PaperPal</h1>'
            '<p>The AI Worksheet Maker · Grades 1–8 · 7 subjects · Word and PDF downloads</p></div>')
    with gr.Row():
        with gr.Column(scale=4, min_width=300):
            grade = gr.Radio(GRADES, value="7", label="1. Grade")
            subject = gr.Radio(SUBJECTS, value="Science", label="2. Subject")
            topic = gr.Dropdown(topics_for("Science", "7"), value=topics_for("Science", "7")[0], label="3. Topic")
            level = gr.Radio(list(LEVELS), value="Medium", label="4. Difficulty")
            with gr.Row():
                n_mcq = gr.Slider(0, MAX_PER_SECTION, value=4, step=1, label="MCQs")
                n_fib = gr.Slider(0, MAX_PER_SECTION, value=3, step=1, label="Fill in the blanks")
                n_short = gr.Slider(0, MAX_PER_SECTION, value=2, step=1, label="Short answers")
            answer_sheet = gr.Radio(["Yes", "No"], value="Yes", label="5. Do you want an answer sheet?")
            make_btn = gr.Button("✨ Make my worksheet", variant="primary", size="lg")
            with gr.Row():
                word_btn = gr.DownloadButton("⬇ Download Word file", interactive=False)
                pdf_btn = gr.DownloadButton("⬇ Download PDF", interactive=False)
        with gr.Column(scale=6):
            preview = gr.HTML()

    inputs = [subject, grade, topic, level, n_mcq, n_fib, n_short, answer_sheet]
    outputs = [preview, word_btn, pdf_btn]
    subject.change(update_topics, [subject, grade], topic)
    grade.change(update_topics, [subject, grade], topic)
    make_btn.click(make_worksheet, inputs, outputs)
    demo.load(make_worksheet, inputs, outputs)

if __name__ == "__main__":
    demo.launch(**(STYLE if GRADIO_6 else {}))
