from pathlib import Path

route_txt = Path("client/src/lessons/Track1PdfRoute.jsx").read_text(encoding="utf-8")
print("=== Track1PdfRoute.jsx ===")
print(route_txt)

val_path = Path("scripts/validate_content.py")
if val_path.exists():
    print("=== validate_content.py ===")
    print(val_path.read_text(encoding="utf-8"))

curr_txt = Path("client/src/curriculumData.js/curriculumData.js").read_text(encoding="utf-8")
idx = curr_txt.find("GEO_T1")
if idx == -1:
    idx = curr_txt.lower().find("geography")
print("=== NEXT SUBJECT (GEOGRAPHY) ===")
print(curr_txt[idx-200:idx+1800])
