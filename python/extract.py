from pathlib import Path

import fitz

project_root = Path(__file__).resolve().parent.parent
pdf_dir = project_root / "HIGH SCHOOL TEXTBOOKS"
out_dir = project_root / "extracted_text"
out_dir.mkdir(parents=True, exist_ok=True)

files = [path for path in pdf_dir.iterdir() if path.suffix.lower() == ".pdf"]
print(f"Found {len(files)} PDFs. Starting extraction...")

for i, pdf_path in enumerate(files, 1):
    doc = fitz.open(pdf_path)
    out_path = out_dir / f"{pdf_path.stem}.txt"
    with out_path.open("w", encoding="utf-8") as f:
        for p_num, page in enumerate(doc, 1):
            f.write(f"\n--- PAGE {p_num} ---\n{page.get_text('text')}")
    print(f"[{i}/{len(files)}] Done: {pdf_path.name} ({len(doc)} pages)")

print("ALL EXTRACTIONS COMPLETE!")
