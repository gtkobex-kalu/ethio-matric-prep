import json
import os
import sys
from collections import Counter

CONTENT_FILES = [
    "client/src/lessons/track1PdfContent.json",
    "client/src/lessons/track2PdfContent.json",
]

PUBLIC_DIR = "client/public/pdfs"


def find_all_pdfs(root_dir):
    pdf_files = set()
    if not os.path.exists(root_dir):
        return pdf_files
    for _, _, files in os.walk(root_dir):
        for f in files:
            if f.lower().endswith(".pdf"):
                pdf_files.add(f)
    return pdf_files


def validate_questions(item_id, questions, expected_count, errors):
    if len(questions) != expected_count:
        errors.append(f"[{item_id}] Expected {expected_count} questions, found {len(questions)}.")

    answer_letters = Counter()
    for idx, q in enumerate(questions, start=1):
        options = q.get("options") or q.get("choices") or []
        if len(options) != 4:
            errors.append(f"[{item_id}] Q{idx} does not have exactly 4 options.")

        ans = q.get("correctAnswer") or q.get("answer") or q.get("correct")
        if ans is None:
            errors.append(f"[{item_id}] Q{idx} is missing an answer key.")
        else:
            answer_letters[str(ans).strip().upper()] += 1

        explanation = q.get("explanation") or q.get("rationale")
        if not explanation or not str(explanation).strip():
            errors.append(f"[{item_id}] Q{idx} is missing a step-by-step explanation.")

    if len(questions) >= 15 and len(answer_letters) < 4:
        errors.append(f"[{item_id}] Answer distribution missing A-D balance: {dict(answer_letters)}")


def validate_file(filepath, available_pdfs):
    if not os.path.exists(filepath):
        return [f"MISSING FILE: {filepath} not found."]

    with open(filepath, "r", encoding="utf-8") as f:
        data = json.load(f)

    errors = []
    for item_id, item in data.items():
        filename = item.get("filename")
        if not filename:
            errors.append(f"[{item_id}] Missing 'filename' field.")
        elif available_pdfs and filename not in available_pdfs:
            errors.append(f"[{item_id}] PDF '{filename}' not found inside {PUBLIC_DIR}.")

        kind = (item.get("kind") or "").lower()
        questions = item.get("questions", [])

        if item_id.endswith("_TEST") or "mastery" in kind:
            validate_questions(item_id, questions, 30, errors)
        elif "mock" in item_id.lower() or "mock" in kind:
            validate_questions(item_id, questions, 60, errors)
        elif "_Q" in item_id or "quiz" in kind:
            validate_questions(item_id, questions, 15, errors)
        else:
            if not item.get("pages"):
                errors.append(f"[{item_id}] Lesson has empty 'pages'.")
            has_practice = bool(item.get("practiceQuestions") or item.get("inlineAnswers"))
            if not has_practice:
                errors.append(f"[{item_id}] Lesson is missing 'inlineAnswers' or 'practiceQuestions'.")

    return errors


def main():
    available_pdfs = find_all_pdfs(PUBLIC_DIR)
    print(f"Found {len(available_pdfs)} PDFs in {PUBLIC_DIR}.\n")

    all_errors = []
    for path in CONTENT_FILES:
        print(f"Validating {path}...")
        errs = validate_file(path, available_pdfs)
        all_errors.extend(errs)

    if all_errors:
        print(f"\nFAILED with {len(all_errors)} release blockers:")
        for e in all_errors:
            print("  -", e)
        sys.exit(1)
    else:
        print("\nPASSED: All curriculum items meet KALAB Academy release standards.")


if __name__ == "__main__":
    main()
