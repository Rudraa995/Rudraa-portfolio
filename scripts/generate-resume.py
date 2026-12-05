"""Generate the placeholder resume PDF.

Usage: python scripts/generate-resume.py
Requires reportlab: pip install reportlab
Replace public/resume.pdf with the real resume whenever it is ready.
"""

from reportlab.lib.colors import HexColor, white
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    HRFlowable,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
)

OUT = "public/resume.pdf"

PURPLE = HexColor("#7c3aed")
BLUE = HexColor("#2563eb")
INK = HexColor("#141019")
MUTED = HexColor("#5b5566")
PALE = HexColor("#f6f3fc")
BORDER = HexColor("#e5e0f2")

doc = SimpleDocTemplate(
    OUT,
    pagesize=letter,
    leftMargin=0.7 * inch,
    rightMargin=0.7 * inch,
    topMargin=0.55 * inch,
    bottomMargin=0.5 * inch,
    title="Rudraa Khadela - Resume (Placeholder)",
    author="Rudraa Khadela",
    subject="ML, AI and Developer resume",
)

styles = getSampleStyleSheet()
name_style = ParagraphStyle(
    "Name",
    parent=styles["Title"],
    fontName="Helvetica-Bold",
    fontSize=25,
    leading=28,
    textColor=white,
    alignment=TA_LEFT,
    spaceAfter=2,
)
role_style = ParagraphStyle(
    "Role",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=10.5,
    leading=13,
    textColor=HexColor("#ddd6fe"),
    spaceAfter=3,
)
contact_style = ParagraphStyle(
    "Contact",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=8.2,
    leading=11,
    textColor=HexColor("#c4b5fd"),
)
section_style = ParagraphStyle(
    "Section",
    parent=styles["Normal"],
    fontName="Helvetica-Bold",
    fontSize=10,
    leading=12,
    textColor=PURPLE,
    spaceBefore=10,
    spaceAfter=3,
)
body_style = ParagraphStyle(
    "Body",
    parent=styles["Normal"],
    fontName="Helvetica",
    fontSize=9.2,
    leading=13,
    textColor=INK,
    alignment=TA_LEFT,
)
muted_style = ParagraphStyle(
    "Muted",
    parent=body_style,
    fontSize=8.6,
    leading=12,
    textColor=MUTED,
)
project_style = ParagraphStyle(
    "Project",
    parent=body_style,
    fontName="Helvetica-Bold",
    textColor=BLUE,
    fontSize=9.2,
    leading=12,
    spaceAfter=1,
)


def section(title):
    return [
        Paragraph(title.upper(), section_style),
        HRFlowable(width="100%", thickness=0.8, color=BORDER, spaceBefore=0, spaceAfter=6),
    ]


def draw_header(canvas, doc):
    width, height = letter
    canvas.saveState()
    canvas.setFillColor(HexColor("#0b0712"))
    canvas.rect(0, height - 1.55 * inch, width, 1.55 * inch, fill=1, stroke=0)
    canvas.setFillColor(PURPLE)
    canvas.rect(0, height - 0.07 * inch, width, 0.07 * inch, fill=1, stroke=0)
    canvas.setFillColor(BLUE)
    canvas.rect(0, height - 0.07 * inch, width / 2, 0.07 * inch, fill=1, stroke=0)
    canvas.setFillColor(PALE)
    canvas.roundRect(
        0.55 * inch,
        0.38 * inch,
        width - 1.1 * inch,
        height - 2.2 * inch,
        10,
        fill=1,
        stroke=0,
    )
    canvas.restoreState()


story = [
    Spacer(1, 2),
    Paragraph("RUDRA KHADELA", name_style),
    Paragraph("ML &bull; AI &bull; Developer", role_style),
    Paragraph(
        "Surat, Gujarat, India &nbsp;|&nbsp; rrudrakhadela@gmail.com &nbsp;|&nbsp; "
        "github.com/Rudraa995 &nbsp;|&nbsp; linkedin.com/in/rudraa-khadela",
        contact_style,
    ),
    Spacer(1, 22),
]

story += section("Profile")
story.append(
    Paragraph(
        "Aspiring AI/ML Engineer with a strong interest in machine learning, deep learning, "
        "computer vision, generative AI and large language models. I turn ideas into practical "
        "solutions with Python, PyTorch and modern AI technologies.",
        body_style,
    )
)

story += section("Core skills")
for label, values in [
    ("Languages", "Python, C, C++, Java"),
    ("Web", "HTML, CSS, JavaScript, React"),
    ("Data & tools", "MySQL, MongoDB, Git &amp; GitHub, VS Code"),
    ("AI / ML", "TensorFlow, PyTorch, OpenCV, Scikit-learn, LangChain"),
    ("Core", "Data Structures &amp; Algorithms, Machine Learning, Deep Learning, Computer Vision"),
]:
    story.append(Paragraph(f"<b>{label}:</b> {values}", body_style))

story += section("Selected projects")
for title, description in [
    (
        "LinkedIn Post Generator",
        "AI-powered post generator built with Python, LangChain, Groq Llama 3, Pandas and Streamlit.",
    ),
    (
        "Resume Analyzer System",
        "ATS scoring and job-match system that extracts resume data and identifies skill gaps.",
    ),
    (
        "TripMate AI",
        "AI travel planner built with LangGraph, LangChain and FastAPI that turns natural-language requests into itineraries.",
    ),
    (
        "Breast Cancer Detection",
        "Machine-learning web app using Python, Flask and Scikit-learn to classify tumors as malignant or benign.",
    ),
]:
    story.append(Paragraph(title, project_style))
    story.append(Paragraph(description, muted_style))
    story.append(Spacer(1, 5))

story += section("Education & experience")
story.append(
    Paragraph(
        "Education and internship details are maintained in <b>data/resume.ts</b>. "
        "Add the final details there and replace this placeholder PDF with the current resume.",
        muted_style,
    )
)

story.append(Spacer(1, 14))
story.append(
    Paragraph(
        "<i>Placeholder resume generated from the portfolio content. Replace public/resume.pdf "
        "with the final file.</i>",
        ParagraphStyle("Footer", parent=muted_style, fontSize=7.4, textColor=MUTED),
    )
)

doc.build(story, onFirstPage=draw_header)
print(f"Generated {OUT}")
