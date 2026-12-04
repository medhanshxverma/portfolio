"""Regenerate the one-page public résumé with Python and reportlab."""
from pathlib import Path
import json
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
profile = json.loads((ROOT / "content/profile.json").read_text())
output = ROOT / "public/resume/medhansh-verma.pdf"
output.parent.mkdir(parents=True, exist_ok=True)
pdf = Canvas(str(output), pagesize=letter, invariant=1, pageCompression=1)
pdf.setAuthor(profile["name"])
pdf.setTitle("Medhansh Verma | Résumé")
pdf.setSubject("Education, selected projects, experience, leadership and achievements")
INK, MUTED, COPPER, LINE = "#23364A", "#43556A", "#8F4726", "#C7CBCB"
width, height = letter
left, right = 43, width - 43
y = height - 48


def draw_text(x, baseline, text, size=10, font="Helvetica", color=INK):
    pdf.setFont(font, size)
    pdf.setFillColor(HexColor(color))
    pdf.drawString(x, baseline, text)


def paragraph(text, size=10.15, leading=13.5):
    global y
    style = ParagraphStyle("body", fontName="Helvetica", fontSize=size,
                           leading=leading, textColor=HexColor(INK), alignment=TA_LEFT)
    p = Paragraph(escape(text), style)
    _, block = p.wrap(right - left, 500)
    p.drawOn(pdf, left, y - block)
    y -= block


def section(title):
    global y
    y -= 19
    draw_text(left, y, title, 10, "Helvetica-Bold", COPPER)
    label_end = left + pdf.stringWidth(title, "Helvetica-Bold", 10) + 12
    pdf.setStrokeColor(HexColor(LINE))
    pdf.setLineWidth(0.55)
    pdf.line(label_end, y + 3, right, y + 3)
    y -= 9


def item(title, date=None, link=None):
    global y
    y -= 13
    draw_text(left, y, title, 10.6, "Helvetica-Bold")
    if date:
        pdf.setFont("Helvetica", 9)
        pdf.setFillColor(HexColor(MUTED))
        pdf.drawRightString(right, y, date)
    if link:
        text_end = left + pdf.stringWidth(title, "Helvetica-Bold", 10.6)
        pdf.linkURL(link, (left, y - 3, text_end, y + 9), relative=0)
    y -= 4


draw_text(left, y, profile["name"], 31, "Times-Bold")
y -= 20
draw_text(left, y, "Computer science undergraduate  /  University of Virginia", 11, color=MUTED)
y -= 19
x = left
for label, url in [("GitHub", profile["github"]), ("LinkedIn", profile["linkedin"]),
                   ("Cricket to Code", profile["medium"])]:
    label_width = pdf.stringWidth(label, "Helvetica-Bold", 9.6)
    draw_text(x, y, label, 9.6, "Helvetica-Bold", COPPER)
    pdf.linkURL(url, (x, y - 3, x + label_width, y + 9), relative=0)
    x += label_width + 18
y -= 1
section("Education")
for entry in profile["education"]:
    item(entry["name"], entry["period"])
    paragraph(entry["degree"] + "  /  " + entry["detail"])

section("Selected projects")
item("PitchVision", "Computer vision", "https://github.com/medhanshxverma/pitchvision")
paragraph("Football film room built on an earlier OpenCV and YOLOv8 tracking project. The AI-assisted reconstruction links recorded player trajectories to video and evaluates detection and identity continuity.")
item("Faultline", "Distributed systems", "https://github.com/medhanshxverma/faultline")
paragraph("AI-assisted Go and PostgreSQL lab for studying worker failures, lease recovery and duplicate result prevention. Recorded experiments make the job lifecycle inspectable.")

section("Experience")
for job in profile["experience"]:
    item(job["organization"] + "  /  " + job["role"], job["period"])
    paragraph(job["summary"] + " " + job["details"][1])

section("Research")
paragraph("Paani Problem Solvers used machine learning to assess water sources for marine species. Co-authored a HiMCM study of dandelion spread using a reaction-diffusion model.")

section("Leadership & service")
for leader in profile["leadership"]:
    item(leader["organization"] + "  /  " + leader["role"], leader["period"])
    paragraph(leader["summary"])

section("Selected achievements")
paragraph("  •  ".join(profile["awards"]), size=9.5)
if y < 35:
    raise RuntimeError(f"Content overflows the page margin by {35-y:.1f} points")
pdf.showPage()
pdf.save()
print(f"Generated one page with {y:.0f} points of bottom clearance.")
