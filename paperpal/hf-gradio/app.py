"""
PaperPal - The AI Worksheet Maker
=================================
This Gradio app shows the PaperPal page (index.html) full-screen, exactly as
it looks on its own. All the worksheet making happens inside that page:
grades 1-8, 7 subjects, MCQs, fill-in-the-blanks, short answers, an optional
answer sheet, and Word / PDF downloads.

If index.html is not uploaded next to this file, the app fetches it from the
PaperPal Space (Durrayshahwar/PaperPal) when it starts.
"""

import shutil
from pathlib import Path

import gradio as gr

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

HERE = Path(__file__).parent
STATIC = HERE / "static"
PAGE = STATIC / "index.html"


def get_page():
    """Make sure static/index.html exists."""
    STATIC.mkdir(exist_ok=True)
    if PAGE.exists():
        return
    if (HERE / "index.html").exists():          # uploaded next to app.py
        shutil.copy(HERE / "index.html", PAGE)
        return
    from huggingface_hub import hf_hub_download  # comes with gradio
    path = hf_hub_download(repo_id="Durrayshahwar/PaperPal", repo_type="space", filename="index.html")
    shutil.copy(path, PAGE)


get_page()
gr.set_static_paths(paths=[STATIC])

# Hide Gradio's own padding and footer so only the PaperPal page shows
CSS = """
footer {display: none !important}
.gradio-container {max-width: 100% !important; padding: 0 !important; margin: 0 !important}
#paperpal {padding: 0 !important; border: 0 !important}
"""
FRAME = ('<iframe src="/gradio_api/file=static/index.html" title="PaperPal" '
         'style="width:100%;height:100vh;min-height:900px;border:0;display:block"></iframe>')

GRADIO_6 = int(gr.__version__.split(".")[0]) >= 6   # Gradio 6 takes css in launch()

with gr.Blocks(title="PaperPal – AI Worksheet Maker", **({} if GRADIO_6 else {"css": CSS})) as demo:
    gr.HTML(FRAME, elem_id="paperpal", padding=False)

if __name__ == "__main__":
    demo.launch(**({"css": CSS} if GRADIO_6 else {}))
