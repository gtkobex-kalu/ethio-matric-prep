import json
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

ROOT = Path(__file__).resolve().parent.parent
PDF_DIR = ROOT / "client" / "public" / "pdfs"
PDF_DIR.mkdir(parents=True, exist_ok=True)


def build_pdf(filename, item):
    pdf_path = PDF_DIR / filename
    doc = SimpleDocTemplate(
        str(pdf_path),
        pagesize=A4,
        leftMargin=44,
        rightMargin=44,
        topMargin=44,
        bottomMargin=44,
    )
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "KalabTitle",
        parent=styles["Heading1"],
        fontSize=15,
        textColor=colors.HexColor("#0f172a"),
        spaceAfter=4,
    )
    sub_style = ParagraphStyle(
        "KalabSub",
        parent=styles["Heading2"],
        fontSize=11,
        textColor=colors.HexColor("#1d4ed8"),
        spaceAfter=10,
    )
    body_style = ParagraphStyle(
        "KalabBody",
        parent=styles["BodyText"],
        fontSize=9.5,
        leading=13.5,
        spaceAfter=6,
    )

    story = [
        Paragraph(f"KALAB ACADEMY • {item['track']}", styles["Normal"]),
        Spacer(1, 4),
        Paragraph(item["heading"], title_style),
        Paragraph(item["subtitle"], sub_style),
    ]
    for page_text in item.get("pages", []):
        for block in page_text.split("\n"):
            clean = block.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
            if clean.strip():
                story.append(Paragraph(clean, body_style))
        story.append(Spacer(1, 6))

    for idx, q in enumerate(item.get("questions", []), 1):
        q_text = f"<b>Q{idx}.</b> {q['question']}"
        story.append(
            Paragraph(
                q_text.replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("&lt;b&gt;", "<b>")
                .replace("&lt;/b&gt;", "</b>"),
                body_style,
            )
        )
        for opt_idx, opt in enumerate(q["options"]):
            letter = ["A", "B", "C", "D"][opt_idx]
            story.append(Paragraph(f"&nbsp;&nbsp;&nbsp;{letter}. {opt}", body_style))
        story.append(Spacer(1, 4))

    doc.build(story)


def save_track_content(content_dict, json_filename):
    for item_id, item_data in content_dict.items():
        item_data.setdefault("questions", [])
        item_data.setdefault("practiceIntro", "")
        item_data.setdefault("practiceQuestions", [])
        item_data.setdefault("inlineAnswers", [])
        if "answerKey" not in item_data:
            item_data["answerKey"] = {
                str(idx): {
                    "correctAnswer": q["correctAnswer"],
                    "answerText": q["answerText"],
                    "explanation": q["explanation"],
                }
                for idx, q in enumerate(item_data.get("questions", []), 1)
            }
        build_pdf(item_data["filename"], item_data)

    out_json = ROOT / "client" / "src" / "lessons" / json_filename
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(content_dict, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Generated {len(content_dict)} PDFs and saved {out_json.name}")
