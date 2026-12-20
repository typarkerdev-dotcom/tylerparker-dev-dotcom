"""Builds public/Tyler_Parker_Resume.pdf from app/data/resume.json.

Plain one-column layout with real text, so applicant tracking systems can read it.
Run from the repo root: python3 scripts/make_resume_pdf.py
"""
import json
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import HRFlowable, ListFlowable, ListItem, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
data = json.loads((ROOT / "app/data/resume.json").read_text())
out = ROOT / "public/Tyler_Parker_Resume.pdf"

ACCENT = HexColor("#c43d1f")
INK = HexColor("#1b1b1b")
MUTED = HexColor("#555555")

base = ParagraphStyle("base", fontName="Helvetica", fontSize=9.2, leading=11.2, textColor=INK)
name = ParagraphStyle("name", base, fontName="Helvetica-Bold", fontSize=20, leading=23, alignment=TA_CENTER)
headline = ParagraphStyle("headline", base, fontSize=10.5, leading=14, alignment=TA_CENTER, textColor=MUTED)
contact = ParagraphStyle("contact", base, alignment=TA_CENTER, spaceAfter=2)
section = ParagraphStyle("section", base, fontName="Helvetica-Bold", fontSize=10.5, leading=13, textColor=ACCENT, spaceBefore=6, spaceAfter=2)
role = ParagraphStyle("role", base, fontName="Helvetica-Bold", fontSize=10, leading=13, spaceBefore=5)
years = ParagraphStyle("years", role, fontName="Helvetica", textColor=MUTED, alignment=2)
bullet = ParagraphStyle("bullet", base)


def p(text, style=base):
    return Paragraph(escape(text), style)


def bullets(points):
    return ListFlowable(
        [ListItem(p(pt, bullet), leftIndent=11, value="\u2022") for pt in points],
        bulletType="bullet", start="\u2022", leftIndent=11, bulletFontSize=8, spaceBefore=1,
    )


def section_head(title):
    return [p(title.upper(), section), HRFlowable(width="100%", thickness=0.6, color=ACCENT, spaceAfter=3)]


def role_line(left, right):
    t = Table([[Paragraph(left, role), p(right, years)]], colWidths=["75%", "25%"])
    t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                           ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
                           ("VALIGN", (0, 0), (-1, -1), "BOTTOM")]))
    return t


story = [
    p(data["name"].upper(), name),
    p(data["headline"], headline),
    Paragraph(
        f'{escape(data["location"])} &nbsp;|&nbsp; <link href="mailto:{data["email"]}">{escape(data["email"])}</link>'
        f' &nbsp;|&nbsp; <link href="{data["linkedin"]}">{escape(data["linkedinLabel"])}</link>',
        contact,
    ),
]

story += section_head("Summary")
story.append(p(" ".join(data["summary"])))

story += section_head("Selected work")
# The same stories as the site's card deck; the ones marked onResume go on the PDF.
for h in [s for s in data["stories"] if s.get("onResume")]:
    story.append(role_line(escape(h["title"]), ""))
    story.append(p(h["where"], ParagraphStyle("hrole", base, textColor=MUTED)))
    story.append(bullets(h["did"] + [h["result"]]))

story += section_head("Experience")
for job in data["jobs"]:
    story.append(role_line(f'{escape(job["role"])} <font name="Helvetica" color="#555555">| {escape(job["org"])}</font>', job["years"].replace(" to ", " - ")))
    # Points that only point back to Selected work are left out of the PDF to keep it to one page.
    pts = [] if job.get("coveredBySelectedWork") else [pt for pt in job["points"] if "(see Selected work)" not in pt]
    if pts:
        story.append(bullets(pts))

story += section_head("Current project")
story.append(p(data["current"]))

story += section_head("Skills")
for s in data["skills"]:
    story.append(Paragraph(f'<b>{escape(s["group"])}:</b> {escape(", ".join(s["items"]))}', ParagraphStyle("skill", base, spaceAfter=2)))

story += section_head("Education and certifications")
edu = [f'{e["name"]}, {e["detail"]}' for e in data["education"]]
story.append(p(" | ".join(edu)))

doc = SimpleDocTemplate(
    str(out), pagesize=letter, leftMargin=0.6 * inch, rightMargin=0.6 * inch, topMargin=0.35 * inch, bottomMargin=0.3 * inch,
    title="Tyler Parker Resume", author="Tyler Parker", subject="Resume", creator="tylerparkerdev.com",
)
doc.build(story)
print(f"wrote {out}")
