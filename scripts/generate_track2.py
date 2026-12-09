import json
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

ROOT = Path(__file__).resolve().parent.parent
OUT_JSON = ROOT / "client" / "src" / "lessons" / "track2PdfContent.json"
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
        story.append(Paragraph(q_text.replace("<", "&lt;").replace(">", "&gt;").replace("&lt;b&gt;", "<b>").replace("&lt;/b&gt;", "</b>"), body_style))
        for opt_idx, opt in enumerate(q["options"]):
            letter = ["A", "B", "C", "D"][opt_idx]
            story.append(Paragraph(f"&nbsp;&nbsp;&nbsp;{letter}. {opt}", body_style))
        story.append(Spacer(1, 4))

    doc.build(story)
TRACK2_CONTENT = {
    "M_T2_1_L1": {
        "filename": "Track2_Unit2_1_Lesson1_Relations_Domain_Range.pdf",
        "kind": "lesson",
        "heading": "Unit 2.1: Core Relations & Functions",
        "subtitle": "Lesson 1: Relations, Domain, and Range",
        "track": "Track 2: Relations & Functions",
        "pages": [
            "Part 1: Ordered Pairs, Cartesian Product & Relations\n1. Cartesian Coordinate System & Cartesian Product\nDEFINITION 1.1 • CARTESIAN PRODUCT & RELATION (G10 TEXTBOOK, PP. 2–9)\nOrdered Pair: A pair of elements (a, b) in a specific order, where a is the first coordinate and b is the second coordinate. Two ordered pairs (a, b) and (c, d) are equal if and only if a = c and b = d.\nCartesian Product (A × B): For two non-empty sets A and B, A × B = { (a, b) : a ∈ A and b ∈ B }. If n(A) = p and n(B) = q, then n(A × B) = p × q.\nRelation: Any subset R of the Cartesian product A × B (written R ⊆ A × B) is called a relation from set A to set B. If (x, y) ∈ R, we say x is related to y under R (x R y).\nTEXTBOOK WORKED EXAMPLES • CARTESIAN PRODUCT & RELATIONS (PP. 6–10)\nExample 1: Let A = {1, 2, 3} and B = {4, 5}. Find A × B and n(A × B).\n• A × B = { (1, 4), (1, 5), (2, 4), (2, 5), (3, 4), (3, 5) }, so n(A × B) = 3 × 2 = 6.\nExample 2: Let A = {2, 3, 4} and B = {4, 6, 8, 9}. Define R = { (x, y) ∈ A × B : x divides y }.\n• Testing each pair: 2 divides 4, 6, 8; 3 divides 6, 9; 4 divides 4, 8.\n• Therefore, R = { (2, 4), (2, 6), (2, 8), (3, 6), (3, 9), (4, 4), (4, 8) }.",
            "Part 2: Domain, Codomain, Range & Representations of Relations\n2. Domain, Range & Arrow Diagrams\nDEFINITION 1.2 • DOMAIN AND RANGE OF A RELATION (PP. 10–14)\nDomain of R: The set of all first coordinates of ordered pairs in R: Dom(R) = { x : (x, y) ∈ R for some y }.\nRange of R: The set of all second coordinates of ordered pairs in R: Ran(R) = { y : (x, y) ∈ R for some x }.\nCodomain: If R ⊆ A × B, then set B is the codomain, and Ran(R) ⊆ B always holds.\nRepresentations of Relations: A relation can be represented by (1) Roster/Listing of ordered pairs, (2) Set-builder rule, (3) Table of values, (4) Arrow diagram, or (5) Cartesian graph.\nTEXTBOOK WORKED EXAMPLES • DOMAIN, RANGE & GRAPHS OF RELATIONS (PP. 11–18)\nExample 1: Find the domain and range of R = { (1, 3), (2, 5), (3, 5), (4, 7) }.\n• Domain(R) = {1, 2, 3, 4} (all first elements). Range(R) = {3, 5, 7} (distinct second elements).\nExample 2: Find the domain and range of the relation R = { (x, y) : y = √(9 − x²) }.\n• For y to be a real number, 9 − x² ≥ 0 ⇒ x² ≤ 9 ⇒ −3 ≤ x ≤ 3. Thus Dom(R) = [−3, 3].\n• Since √(9 − x²) ≥ 0 and reaches its maximum √9 = 3 at x = 0, Ran(R) = [0, 3].\nExample 3 (Inequality Graph, p. 16): Sketch R = { (x, y) : y ≥ 2x − 1 and x < 2 }.\n• Draw a solid boundary line for y = 2x − 1 (since ≥ includes the line) and shade above it; draw a dashed vertical line at x = 2 (since < excludes x = 2) and shade to its left. The overlapping region is the graph of R.\nLESSON 1 PRACTICE CHECK (G10 EXERCISES 1.2 – 1.6)\n1. If (2x − 1, 5) = (7, y + 2), find the values of x and y. (Exercise 1.2)\n2. Let A = {1, 2, 3, 4} and R = { (x, y) ∈ A × A : x + y = 5 }. List R and find Dom(R) and Ran(R). (Exercise 1.3)\n3. Determine the domain and range of R = { (x, y) : y = 1 / (x − 4) }. (Exercise 1.5)\n4. Describe the boundary lines (solid or dashed) and shading for R = { (x, y) : y < −x + 3 }. (Exercise 1.6)"
        ],
        "questions": [],
        "practiceIntro": "",
        "practiceQuestions": [],
        "answerKey": {},
        "inlineAnswers": [
            "1) x = 4, y = 3  |  2) R = {(1,4), (2,3), (3,2), (4,1)}, Dom(R) = {1,2,3,4}, Ran(R) = {1,2,3,4}  |  3) Dom(R) = ℝ \\ {4}, Ran(R) = ℝ \\ {0}  |  4) Dashed boundary line y = −x + 3 with region shaded below the line."
        ],
    },
    "M_T2_1_L2": {
        "filename": "Track2_Unit2_1_Lesson2_Functions_And_Types.pdf",
        "kind": "lesson",
        "heading": "Unit 2.1: Core Relations & Functions",
        "subtitle": "Lesson 2: Definition and Types of Functions",
        "track": "Track 2: Relations & Functions",
        "pages": [
            "Part 1: Definition of a Function & Classification\n1. What Makes a Relation a Function?\nDEFINITION 1.3 • FUNCTION & VERTICAL LINE TEST (G10 TEXTBOOK, PP. 19–25)\nFunction: A relation f from set A to set B is a function if and only if EVERY element x ∈ A is paired with ONE AND ONLY ONE element y ∈ B (written f : A → B, y = f(x)).\nTwo Key Rules: (1) No element in the domain A can be left unpaired; (2) No first coordinate x can appear with two different second coordinates (no one-to-many mapping).\nVertical Line Test: A graph in the xy-plane represents a function if and only if no vertical line intersects the graph at more than one point.\nDEFINITION 1.4 • ONE-TO-ONE, ONTO & BIJECTIVE FUNCTIONS (PP. 26–30)\nOne-to-One (Injective): f : A → B is one-to-one if distinct inputs produce distinct outputs: f(x₁) = f(x₂) ⇒ x₁ = x₂. Graphically verified by the Horizontal Line Test (every horizontal line hits the graph at most once).\nOnto (Surjective): f : A → B is onto if every element in codomain B is mapped to by at least one element in A, i.e., Ran(f) = B.\nOne-to-One Correspondence (Bijective): A function that is both one-to-one and onto.\nTEXTBOOK WORKED EXAMPLES • TESTING FUNCTIONS & INJECTIVITY (PP. 21–29)\nExample 1: Determine whether R₁ = {(1, 2), (2, 3), (3, 2)} and R₂ = {(1, 2), (1, 4), (2, 5)} are functions.\n• R₁ is a function (each first coordinate 1, 2, 3 has a unique output; different inputs may share output 2), though R₁ is NOT one-to-one.\n• R₂ is NOT a function because input 1 maps to two outputs (2 and 4).\nExample 2: Prove algebraically that f(x) = 3x − 5 is one-to-one on ℝ.\n• Assume f(x₁) = f(x₂) ⇒ 3x₁ − 5 = 3x₂ − 5 ⇒ 3x₁ = 3x₂ ⇒ x₁ = x₂. Hence f is one-to-one.",
            "Part 2: Special Functions & Their Graphs\n2. Power, Absolute Value, Signum & Greatest Integer Functions\nSPECIAL FUNCTIONS SUMMARY (G10 TEXTBOOK, PP. 30–36)\nPower Function: f(x) = xⁿ (n ∈ ℕ). For even n (e.g., x²), the graph is U-shaped (symmetric about the y-axis, Dom = ℝ, Ran = [0, ∞)). For odd n (e.g., x³), the graph passes through the origin with opposite end behaviors (Dom = ℝ, Ran = ℝ).\nAbsolute Value (Modulus) Function: f(x) = |x| = { x if x ≥ 0; −x if x < 0 }. V-shaped graph with vertex at (0, 0), Dom = ℝ, Ran = [0, ∞).\nSignum Function: sgn(x) = { 1 if x > 0; 0 if x = 0; −1 if x < 0 }. Dom = ℝ, Ran = {−1, 0, 1}.\nGreatest Integer (Floor) Function: f(x) = ⌊x⌋ = the greatest integer less than or equal to x. Step-function graph with closed dots on left endpoints and open dots on right endpoints; Dom = ℝ, Ran = ℤ.\nTEXTBOOK WORKED EXAMPLES • EVALUATING SPECIAL FUNCTIONS (PP. 31–36)\nExample 1: Evaluate f(x) = ⌊x⌋ + |x| + sgn(x) at x = −2.4 and x = 3.7.\n• At x = −2.4: ⌊−2.4⌋ = −3, |−2.4| = 2.4, sgn(−2.4) = −1 ⇒ Sum = −3 + 2.4 − 1 = −1.6.\n• At x = 3.7: ⌊3.7⌋ = 3, |3.7| = 3.7, sgn(3.7) = 1 ⇒ Sum = 3 + 3.7 + 1 = 7.7.\nExample 2: Find the domain and range of g(x) = |x − 2| + 3.\n• Shifting |x| right 2 units and up 3 units puts the vertex at (2, 3). Dom(g) = ℝ, Ran(g) = [3, ∞).\nLESSON 2 PRACTICE CHECK (G10 EXERCISES 1.8 – 1.15)\n1. Show whether f(x) = x² + 1 is one-to-one on ℝ. (Exercise 1.14)\n2. Evaluate ⌊−0.1⌋, ⌊4.99⌋, and sgn(−7) + sgn(0). (Exercise 1.15)\n3. Find the domain and range of h(x) = −|x + 1| + 4. (Exercise 1.12)\n4. Solve for x: ⌊2x − 1⌋ = 3. (Review Exercise)"
        ],
        "questions": [],
        "practiceIntro": "",
        "practiceQuestions": [],
        "answerKey": {},
        "inlineAnswers": [
            "1) Not one-to-one since f(2) = f(−2) = 5 while 2 ≠ −2  |  2) ⌊−0.1⌋ = −1, ⌊4.99⌋ = 4, sgn(−7) + sgn(0) = −1 + 0 = −1  |  3) Dom(h) = ℝ, Ran(h) = (−∞, 4]  |  4) 3 ≤ 2x − 1 < 4 ⇒ 2 ≤ x < 2.5, i.e., [2, 2.5)."
        ],
    },
    "M_T2_2_L1": {
        "filename": "Track2_Unit2_2_Lesson1_Composition_Of_Functions.pdf",
        "kind": "lesson",
        "heading": "Unit 2.2: Advanced Function Operations",
        "subtitle": "Lesson 1: Composition of Functions",
        "track": "Track 2: Relations & Functions",
        "pages": [
            "Part 1: Algebra of Functions & Definition of Composition\n1. Combining Functions & Composite Notation (f ∘ g)\nDEFINITION 1.5 • ALGEBRA & COMPOSITION OF FUNCTIONS (G10 TEXTBOOK, PP. 37–43)\nPointwise Operations: For functions f and g with overlapping domains, (f + g)(x) = f(x) + g(x), (f − g)(x) = f(x) − g(x), (f · g)(x) = f(x) · g(x), and (f / g)(x) = f(x) / g(x) where g(x) ≠ 0.\nComposition of Functions (f ∘ g): Given g : A → B and f : B → C, the composite function (f ∘ g)(x) = f(g(x)) applies g first to x, then applies f to the result g(x).\nDomain of Composite Function: Dom(f ∘ g) = { x ∈ Dom(g) : g(x) ∈ Dom(f) }. Both conditions must hold!\nNon-Commutativity: In general, (f ∘ g)(x) ≠ (g ∘ f)(x). Order matters.\nTEXTBOOK WORKED EXAMPLES • EVALUATING & FORMING COMPOSITES (PP. 38–42)\nExample 1: Let f(x) = 2x + 3 and g(x) = x² − 1. Find (f ∘ g)(2), (g ∘ f)(2), (f ∘ g)(x), and (g ∘ f)(x).\n• (f ∘ g)(2) = f(g(2)) = f(2² − 1) = f(3) = 2(3) + 3 = 9.\n• (g ∘ f)(2) = g(f(2)) = g(2(2) + 3) = g(7) = 7² − 1 = 48. Notice 9 ≠ 48.\n• (f ∘ g)(x) = f(x² − 1) = 2(x² − 1) + 3 = 2x² + 1.\n• (g ∘ f)(x) = g(2x + 3) = (2x + 3)² − 1 = 4x² + 12x + 8.",
            "Part 2: Domain of Composite Functions & Decomposition\n2. Finding Restricted Domains & Decomposing Functions\nDOMAIN STRATEGY FOR f(g(x)) (G10 TEXTBOOK, PP. 42–45)\nStep 1: Find Dom(g) (any x excluded from g is automatically excluded from f ∘ g).\nStep 2: Set the inner output g(x) inside Dom(f) and solve for x.\nStep 3: Take the intersection of Step 1 and Step 2.\nTEXTBOOK WORKED EXAMPLES • DOMAIN & DECOMPOSITION (PP. 43–45)\nExample 1: Let f(x) = √x and g(x) = x − 3. Find (f ∘ g)(x) and its domain.\n• (f ∘ g)(x) = f(x − 3) = √(x − 3).\n• Dom(g) = ℝ; for g(x) ∈ Dom(f) = [0, ∞), we need x − 3 ≥ 0 ⇒ x ≥ 3. Thus Dom(f ∘ g) = [3, ∞).\nExample 2: Let f(x) = 1 / (x − 2) and g(x) = 3 / x. Find Dom(f ∘ g).\n• Step 1: Dom(g) requires x ≠ 0.\n• Step 2: g(x) ∈ Dom(f) requires g(x) ≠ 2 ⇒ 3 / x ≠ 2 ⇒ x ≠ 3/2.\n• Step 3: Dom(f ∘ g) = ℝ \\ {0, 3/2}.\nExample 3 (Decomposition): Express H(x) = √(5x + 1) as (f ∘ g)(x).\n• Choose inner function g(x) = 5x + 1 and outer function f(x) = √x; then f(g(x)) = √(5x + 1).\nLESSON 1 PRACTICE CHECK (G10 EXERCISES 1.16 – 1.19)\n1. Given f = {(1, 4), (2, 5), (3, 6)} and g = {(4, 7), (5, 8), (6, 9)}, find g ∘ f. (Exercise 1.16)\n2. If f(x) = 3x − 2 and g(x) = x² + 4, find (f ∘ g)(−1) and (g ∘ f)(x). (Exercise 1.17)\n3. Find the domain of (f ∘ g)(x) when f(x) = 1 / (x + 1) and g(x) = √(x − 2). (Exercise 1.18)\n4. If (f ∘ g)(x) = 6x − 5 and f(x) = 2x + 1, find g(x). (Exercise 1.19)"
        ],
        "questions": [],
        "practiceIntro": "",
        "practiceQuestions": [],
        "answerKey": {},
        "inlineAnswers": [
            "1) g ∘ f = {(1, 7), (2, 8), (3, 9)}  |  2) (f ∘ g)(−1) = 13; (g ∘ f)(x) = 9x² − 12x + 8  |  3) [2, ∞) (since x ≥ 2 and √(x−2) ≠ −1 always holds)  |  4) 2g(x) + 1 = 6x − 5 ⇒ g(x) = 3x − 3."
        ],
    },
    "M_T2_2_L2": {
        "filename": "Track2_Unit2_2_Lesson2_Inverse_Relations_And_Functions.pdf",
        "kind": "lesson",
        "heading": "Unit 2.2: Advanced Function Operations",
        "subtitle": "Lesson 2: Inverse of Relations, Inverse Functions, and Their Graphs",
        "track": "Track 2: Relations & Functions",
        "pages": [
            "Part 1: Inverse Relations & Existence of Inverse Functions\n1. Reversing Ordered Pairs & One-to-One Requirement\nDEFINITION 1.6 • INVERSE OF A RELATION & INVERSE FUNCTION (G10 TEXTBOOK, PP. 46–53)\nInverse Relation (R⁻¹): For any relation R from A to B, the inverse relation R⁻¹ from B to A is obtained by interchanging the first and second coordinates: R⁻¹ = { (y, x) : (x, y) ∈ R }.\nDomain & Range Swap: Dom(R⁻¹) = Ran(R) and Ran(R⁻¹) = Dom(R).\nExistence of Inverse Function (f⁻¹): The inverse relation f⁻¹ of a function f is itself a function if and only if f is one-to-one (injective).\nCancellation Identities: If f⁻¹ exists, then (f⁻¹ ∘ f)(x) = x for all x ∈ Dom(f), and (f ∘ f⁻¹)(x) = x for all x ∈ Dom(f⁻¹).\nTEXTBOOK WORKED EXAMPLES • FINDING INVERSE RELATIONS & FUNCTIONS (PP. 47–52)\nExample 1: Find R⁻¹ if R = { (1, 3), (2, 5), (3, 5) }. Is R⁻¹ a function?\n• R⁻¹ = { (3, 1), (5, 2), (5, 3) }. R⁻¹ is NOT a function because input 5 maps to both 2 and 3 (since R was not one-to-one).\nExample 2: Find the inverse function f⁻¹(x) for f(x) = (2x − 1) / (x + 3), x ≠ −3.\n• Step 1: Write y = (2x − 1) / (x + 3).\n• Step 2: Interchange x and y: x = (2y − 1) / (y + 3).\n• Step 3: Solve for y: x(y + 3) = 2y − 1 ⇒ xy + 3x = 2y − 1 ⇒ y(x − 2) = −3x − 1 ⇒ y = (−3x − 1) / (x − 2).\n• Step 4: Thus f⁻¹(x) = (3x + 1) / (2 − x), with Dom(f⁻¹) = ℝ \\ {2} = Ran(f).",
            "Part 2: Graphs of Inverse Functions & Line of Symmetry\n2. Reflection Across the Line y = x\nGEOMETRIC PROPERTY OF INVERSE GRAPHS (G10 TEXTBOOK, PP. 51–55)\nReflection Rule: If point (a, b) lies on the graph of y = f(x), then point (b, a) lies on the graph of y = f⁻¹(x).\nLine of Symmetry: The graphs of y = f(x) and y = f⁻¹(x) are mirror images of each other across the identity line y = x.\nDomain Restriction: Non-one-to-one functions like f(x) = x² gain an inverse when restricted to x ≥ 0, giving f⁻¹(x) = √x.\nTEXTBOOK WORKED EXAMPLES • INVERSE GRAPHS & RESTRICTIONS (PP. 52–55)\nExample 1: Sketch f(x) = 2x + 4 and f⁻¹(x) = (x − 4)/2.\n• Points on f: (−2, 0), (0, 4), (1, 6). Swapping coordinates gives points on f⁻¹: (0, −2), (4, 0), (6, 1). Both lines intersect on the line y = x at (−4, −4).\nExample 2: Find f⁻¹(x) for f(x) = x² + 2 with x ≥ 0.\n• Swap x and y: x = y² + 2 ⇒ y² = x − 2 ⇒ y = √(x − 2) (taking positive root since y ≥ 0). Dom(f⁻¹) = [2, ∞), Ran(f⁻¹) = [0, ∞).\nLESSON 2 PRACTICE CHECK (G10 EXERCISES 1.20 – 1.23)\n1. Find the inverse of f(x) = 5x − 7 and verify that f(f⁻¹(x)) = x. (Exercise 1.20)\n2. Determine the domain and range of f⁻¹ if f(x) = √(x + 4). (Exercise 1.21)\n3. Find f⁻¹(x) for f(x) = (3x + 2) / (x − 1), x ≠ 1. (Exercise 1.22)\n4. If (3, −5) is on the graph of y = f(x), what point must lie on y = f⁻¹(x)? (Exercise 1.23)"
        ],
        "questions": [],
        "practiceIntro": "",
        "practiceQuestions": [],
        "answerKey": {},
        "inlineAnswers": [
            "1) f⁻¹(x) = (x + 7)/5; f((x+7)/5) = 5((x+7)/5) − 7 = x  |  2) Dom(f⁻¹) = Ran(f) = [0, ∞), Ran(f⁻¹) = Dom(f) = [−4, ∞)  |  3) f⁻¹(x) = (x + 2)/(x − 3), x ≠ 3  |  4) (−5, 3)."
        ],
    },
    "M_T2_2_L3": {
        "filename": "Track2_Unit2_2_Lesson3_Applications_Of_Relations_And_Functions.pdf",
        "kind": "lesson",
        "heading": "Unit 2.2: Advanced Function Operations",
        "subtitle": "Lesson 3: Applications of Relations and Functions",
        "track": "Track 2: Relations & Functions",
        "pages": [
            "Part 1: Modeling Real-World Relationships with Functions\n1. Linear, Piecewise & Step Function Models\nREAL-WORLD FUNCTION MODELING (G10 TEXTBOOK, PP. 56–60)\nCost, Revenue & Profit Models: Total cost C(x) = Fixed Cost + (Variable Cost per unit) · x; Revenue R(x) = Price · x; Profit P(x) = R(x) − C(x). Break-even occurs when R(x) = C(x).\nPiecewise & Step Models: Utility tariffs (electricity/water tiers), taxi fares, and income tax brackets use piecewise linear or greatest-integer step functions where rates change across intervals.\nUnit Conversion & Inverse Models: Temperature conversion F(C) = (9/5)C + 32 has inverse C(F) = (5/9)(F − 32), letting us convert back and forth cleanly.\nTEXTBOOK WORKED EXAMPLES • APPLIED FUNCTION PROBLEMS (PP. 56–59)\nExample 1 (Business Break-Even): A small printing shop in Mekelle has fixed monthly costs of 4,500 Birr and spends 15 Birr per notebook printed. Each notebook sells for 40 Birr.\n• Cost: C(x) = 4500 + 15x; Revenue: R(x) = 40x; Profit: P(x) = 40x − (4500 + 15x) = 25x − 4500.\n• Break-even point: 25x − 4500 = 0 ⇒ x = 180 notebooks.",
            "Part 2: Composite & Inverse Functions in Science & Economics\n2. Chained Processes & Multi-Step Discounts\nCOMPOSITE MODELING STRATEGY (G10 TEXTBOOK, PP. 58–60)\nChained Formulas: When quantity y depends on x via g(x) and quantity z depends on y via f(y), express z directly in terms of x using (f ∘ g)(x) = f(g(x)).\nTEXTBOOK WORKED EXAMPLES • COMPOSITION & INVERSE APPLICATIONS (PP. 58–60)\nExample 1 (Geometry & Rate): A spherical balloon is inflated so its radius increases with time t (in seconds) as r(t) = 2t cm. Express the surface area S(r) = 4πr² as a function of time t.\n• (S ∘ r)(t) = S(r(t)) = 4π(2t)² = 16πt² cm². At t = 3 s, S = 16π(9) = 144π cm².\nExample 2 (Sequential Pricing): A store offers a 20% discount f(p) = 0.80p followed by a 50 Birr coupon g(p) = p − 50.\n• Applying discount first, then coupon: (g ∘ f)(p) = 0.80p − 50. For a 500 Birr item, price = 0.80(500) − 50 = 350 Birr.\n• Applying coupon first, then discount: (f ∘ g)(p) = 0.80(p − 50) = 0.80p − 40 = 360 Birr (10 Birr more expensive).\nLESSON 3 PRACTICE CHECK (G10 EXERCISES 1.24 – 1.28)\n1. A taxi charges a 30 Birr base fare plus 12 Birr per km. Write the fare function F(d) and find its inverse d(F) to determine km traveled for a 150 Birr fare. (Exercise 1.24)\n2. A circular ripple expands at r(t) = 0.5t meters after t seconds. Write A(t) for the area A(r) = πr² and find A(4). (Exercise 1.26)\n3. If C(x) = 2000 + 25x and R(x) = 45x, find the break-even quantity x. (Exercise 1.27)\n4. A worker earns 80 Birr/hr for up to 40 hours and 120 Birr/hr for overtime hours above 40. Write a piecewise function E(h) and evaluate E(45). (Exercise 1.28)"
        ],
        "questions": [],
        "practiceIntro": "",
        "practiceQuestions": [],
        "answerKey": {},
        "inlineAnswers": [
            "1) F(d) = 30 + 12d; d(F) = (F − 30)/12 ⇒ d(150) = 10 km  |  2) A(t) = π(0.5t)² = 0.25πt²; A(4) = 4π m²  |  3) 45x = 2000 + 25x ⇒ 20x = 2000 ⇒ x = 100 units  |  4) E(h) = { 80h if 0 ≤ h ≤ 40; 3200 + 120(h − 40) if h > 40 }; E(45) = 3800 Birr."
        ],
    },
    "M_T2_1_Q1": {
        "filename": "Track2_Unit2_1_Quiz2_1_Textbook.pdf",
        "kind": "quiz",
        "heading": "Unit 2.1: Core Relations & Functions",
        "subtitle": "Quiz 2.1 (Textbook Assessment)",
        "track": "Track 2: Relations & Functions",
        "pages": [
            "Source: Grade 10 Mathematics Student Textbook — Unit 1 Exercises (1.1 – 1.15) & Review Exercise (pp. 61–66)\nInstructions: Select the single best option (A, B, C, or D) for each question. The correct answer and step-by-step explanation appear as soon as you answer."
        ],
        "questions": [
            {
                "id": "question-1",
                "exercise": "Exercise 1.2 Q1",
                "question": "If (3x + 1, 2y − 3) = (10, 5), what are the values of x and y respectively?",
                "options": ["3 and 4", "4 and 3", "3 and 1", "9 and 8"],
                "correctAnswer": "A",
                "answerText": "3 and 4",
                "explanation": "Equating coordinates gives 3x + 1 = 10 ⇒ 3x = 9 ⇒ x = 3, and 2y − 3 = 5 ⇒ 2y = 8 ⇒ y = 4."
            },
            {
                "id": "question-2",
                "exercise": "Exercise 1.2 Q3",
                "question": "If n(A) = 4 and n(B) = 5, how many elements are in the Cartesian product A × B?",
                "options": ["9", "16", "20", "25"],
                "correctAnswer": "C",
                "answerText": "20",
                "explanation": "By definition, n(A × B) = n(A) × n(B) = 4 × 5 = 20."
            },
            {
                "id": "question-3",
                "exercise": "Exercise 1.3 Q2",
                "question": "Let R = { (2, 4), (3, 6), (2, 8), (5, 6) }. What is the range of R?",
                "options": ["{2, 3, 5}", "{4, 6, 8}", "{2, 3, 4, 5, 6, 8}", "{4, 6, 6, 8}"],
                "correctAnswer": "B",
                "answerText": "{4, 6, 8}",
                "explanation": "The range is the set of distinct second coordinates in R: {4, 6, 8}."
            },
            {
                "id": "question-4",
                "exercise": "Exercise 1.5 Q1",
                "question": "What is the domain of the relation R = { (x, y) : y = √(16 − x²) }?",
                "options": ["(−∞, 4]", "[0, 4]", "(−4, 4)", "[−4, 4]"],
                "correctAnswer": "D",
                "answerText": "[−4, 4]",
                "explanation": "For y to be real, 16 − x² ≥ 0 ⇒ x² ≤ 16 ⇒ −4 ≤ x ≤ 4, which is [−4, 4]."
            },
            {
                "id": "question-5",
                "exercise": "Exercise 1.5 Q4",
                "question": "What is the range of the relation R = { (x, y) : y = x² + 3 } for x ∈ ℝ?",
                "options": ["ℝ", "[0, ∞)", "[3, ∞)", "(3, ∞)"],
                "correctAnswer": "C",
                "answerText": "[3, ∞)",
                "explanation": "Since x² ≥ 0 for all real x, x² + 3 ≥ 3, so Ran(R) = [3, ∞)."
            },
            {
                "id": "question-6",
                "exercise": "Exercise 1.6 Q2",
                "question": "Which description matches the graph of the relation R = { (x, y) : y > 2x + 1 }?",
                "options": [
                    "Solid line y = 2x + 1 with shading above",
                    "Dashed line y = 2x + 1 with shading above",
                    "Dashed line y = 2x + 1 with shading below",
                    "Solid line y = 2x + 1 with shading below"
                ],
                "correctAnswer": "B",
                "answerText": "Dashed line y = 2x + 1 with shading above",
                "explanation": "Strict inequality (>) uses a dashed boundary line, and y > 2x + 1 shades the region above the line."
            },
            {
                "id": "question-7",
                "exercise": "Exercise 1.7 Q1",
                "question": "Which of the following sets of ordered pairs represents a function?",
                "options": [
                    "{(1, 2), (2, 3), (3, 2)}",
                    "{(1, 2), (1, 3), (2, 4)}",
                    "{(0, 1), (2, 3), (0, 5)}",
                    "{(4, 1), (4, 2), (4, 3)}"
                ],
                "correctAnswer": "A",
                "answerText": "{(1, 2), (2, 3), (3, 2)}",
                "explanation": "In {(1, 2), (2, 3), (3, 2)}, every first coordinate appears only once. Different inputs (1 and 3) may share the same output (2)."
            },
            {
                "id": "question-8",
                "exercise": "Exercise 1.8 Q2",
                "question": "Which geometric test determines whether a graph in the xy-plane is a function?",
                "options": ["Horizontal Line Test", "Symmetry Test", "Origin Test", "Vertical Line Test"],
                "correctAnswer": "D",
                "answerText": "Vertical Line Test",
                "explanation": "A graph represents a function if and only if no vertical line intersects it more than once."
            },
            {
                "id": "question-9",
                "exercise": "Exercise 1.10 Q3",
                "question": "What is the domain of f(x) = (x + 2) / (x² − 9)?",
                "options": ["ℝ \\ {3}", "ℝ \\ {−2}", "ℝ \\ {−3, 3}", "ℝ \\ {−3, 2, 3}"],
                "correctAnswer": "C",
                "answerText": "ℝ \\ {−3, 3}",
                "explanation": "Setting the denominator equal to zero gives x² − 9 = 0 ⇒ x = ±3, so −3 and 3 are excluded."
            },
            {
                "id": "question-10",
                "exercise": "Exercise 1.14 Q1",
                "question": "Which of the following functions from ℝ to ℝ is one-to-one (injective)?",
                "options": ["f(x) = x² + 4", "f(x) = |x|", "f(x) = 5x − 2", "f(x) = 7"],
                "correctAnswer": "C",
                "answerText": "f(x) = 5x − 2",
                "explanation": "If 5x₁ − 2 = 5x₂ − 2, then x₁ = x₂. The others fail the Horizontal Line Test."
            },
            {
                "id": "question-11",
                "exercise": "Exercise 1.14 Q4",
                "question": "A function f : A → B is onto (surjective) if and only if:",
                "options": ["Ran(f) = B", "Dom(f) = B", "f(x₁) = f(x₂) ⇒ x₁ = x₂", "n(A) < n(B)"],
                "correctAnswer": "A",
                "answerText": "Ran(f) = B",
                "explanation": "By Definition 1.4, f is onto when every element of the codomain B is an image of at least one element in A, so Ran(f) = B."
            },
            {
                "id": "question-12",
                "exercise": "Exercise 1.15 Q1",
                "question": "What is the value of ⌊−3.2⌋ + ⌊4.8⌋?",
                "options": ["1", "0", "2", "−1"],
                "correctAnswer": "B",
                "answerText": "0",
                "explanation": "⌊−3.2⌋ is the greatest integer ≤ −3.2, which is −4. ⌊4.8⌋ = 4. Their sum is −4 + 4 = 0."
            },
            {
                "id": "question-13",
                "exercise": "Exercise 1.15 Q3",
                "question": "What is the range of the signum function f(x) = sgn(x) for x ∈ ℝ?",
                "options": ["[−1, 1]", "ℝ", "{−1, 0, 1}", "{0, 1}"],
                "correctAnswer": "C",
                "answerText": "{−1, 0, 1}",
                "explanation": "The signum function outputs only −1 (for x < 0), 0 (for x = 0), or 1 (for x > 0)."
            },
            {
                "id": "question-14",
                "exercise": "Review Exercise Q7",
                "question": "What is the range of f(x) = |x − 3| − 2?",
                "options": ["[3, ∞)", "(−∞, −2]", "[−3, ∞)", "[−2, ∞)"],
                "correctAnswer": "D",
                "answerText": "[−2, ∞)",
                "explanation": "Since |x − 3| ≥ 0 for all real x, |x − 3| − 2 ≥ −2, giving Ran(f) = [−2, ∞)."
            },
            {
                "id": "question-15",
                "exercise": "Review Exercise Q9",
                "question": "If ⌊x + 2⌋ = 5, which interval represents all possible real values of x?",
                "options": ["[3, 4)", "(3, 4]", "[5, 6)", "[2, 3)"],
                "correctAnswer": "A",
                "answerText": "[3, 4)",
                "explanation": "⌊x + 2⌋ = 5 means 5 ≤ x + 2 < 6. Subtracting 2 gives 3 ≤ x < 4, i.e., [3, 4)."
            }
        ],
    },
    "M_T2_2_Q1": {
        "filename": "Track2_Unit2_2_Quiz2_2_Textbook.pdf",
        "kind": "quiz",
        "heading": "Unit 2.2: Combinations & Inverses",
        "subtitle": "Quiz 2.2 (Textbook Assessment)",
        "track": "Track 2: Relations & Functions",
        "pages": [
            "Source: Grade 10 Mathematics Student Textbook — Unit 1 Exercises (1.16 – 1.21) & Review Exercise (pp. 61–66)\nInstructions: Select the single best option (A, B, C, or D) for each question. The correct answer and step-by-step explanation appear as soon as you answer."
        ],
        "questions": [
            {
                "id": "question-1",
                "exercise": "Exercise 1.16 Q1",
                "question": "If f(x) = 3x + 2 and g(x) = x² − 5, what is (f + g)(3)?",
                "options": ["15", "11", "44", "7"],
                "correctAnswer": "A",
                "answerText": "15",
                "explanation": "f(3) = 3(3) + 2 = 11 and g(3) = 3² − 5 = 4. Therefore, (f + g)(3) = 11 + 4 = 15."
            },
            {
                "id": "question-2",
                "exercise": "Exercise 1.16 Q2",
                "question": "Given f(x) = √(x − 1) and g(x) = √(7 − x), what is the domain of (f − g)(x)?",
                "options": ["[1, ∞)", "(−∞, 7]", "[1, 7]", "(1, 7)"],
                "correctAnswer": "C",
                "answerText": "[1, 7]",
                "explanation": "Dom(f) = [1, ∞) and Dom(g) = (−∞, 7]. The domain of f − g is Dom(f) ∩ Dom(g) = [1, 7]."
            },
            {
                "id": "question-3",
                "exercise": "Exercise 1.16 Q4",
                "question": "If f(x) = 2x − 1 and g(x) = x − 4, what is the domain of the quotient function (f / g)(x)?",
                "options": ["ℝ \\ {1/2}", "ℝ \\ {4}", "ℝ \\ {1/2, 4}", "ℝ"],
                "correctAnswer": "B",
                "answerText": "ℝ \\ {4}",
                "explanation": "Both f and g have domain ℝ, and g(x) = 0 when x − 4 = 0 ⇒ x = 4, which must be excluded."
            },
            {
                "id": "question-4",
                "exercise": "Exercise 1.17 Q1",
                "question": "Let f(x) = 2x + 3 and g(x) = x² − 1. What is (f ∘ g)(2)?",
                "options": ["48", "9", "7", "15"],
                "correctAnswer": "B",
                "answerText": "9",
                "explanation": "(f ∘ g)(2) = f(g(2)). First, g(2) = 2² − 1 = 3. Then, f(3) = 2(3) + 3 = 9."
            },
            {
                "id": "question-5",
                "exercise": "Exercise 1.17 Q2",
                "question": "Using the same functions f(x) = 2x + 3 and g(x) = x² − 1, what is (g ∘ f)(x)?",
                "options": ["2x² + 1", "4x² + 12x + 8", "4x² + 8", "2x² + 3"],
                "correctAnswer": "B",
                "answerText": "4x² + 12x + 8",
                "explanation": "(g ∘ f)(x) = g(2x + 3) = (2x + 3)² − 1 = (4x² + 12x + 9) − 1 = 4x² + 12x + 8."
            },
            {
                "id": "question-6",
                "exercise": "Exercise 1.18 Q1",
                "question": "If f(x) = 1 / (x − 2) and g(x) = x + 3, what is the domain of (f ∘ g)(x)?",
                "options": ["ℝ \\ {2}", "ℝ \\ {−3}", "ℝ \\ {−1}", "ℝ \\ {−1, 2}"],
                "correctAnswer": "C",
                "answerText": "ℝ \\ {−1}",
                "explanation": "g(x) must belong to Dom(f) = ℝ \\ {2}, so x + 3 ≠ 2 ⇒ x ≠ −1."
            },
            {
                "id": "question-7",
                "exercise": "Exercise 1.18 Q3",
                "question": "Let f = {(1, 4), (2, 5), (3, 6)} and g = {(4, 8), (5, 9), (7, 10)}. What is g ∘ f?",
                "options": ["{(1, 8), (2, 9)}", "{(1, 8), (2, 9), (3, 10)}", "{(4, 1), (5, 2)}", "{(1, 4), (2, 5)}"],
                "correctAnswer": "A",
                "answerText": "{(1, 8), (2, 9)}",
                "explanation": "f(1) = 4 and g(4) = 8 gives (1, 8); f(2) = 5 and g(5) = 9 gives (2, 9); f(3) = 6 is not in Dom(g)."
            },
            {
                "id": "question-8",
                "exercise": "Exercise 1.19 Q1",
                "question": "Which condition guarantees that a function f has an inverse function f⁻¹?",
                "options": ["f is strictly positive", "f is a polynomial", "f is one-to-one", "f passes the Vertical Line Test"],
                "correctAnswer": "C",
                "answerText": "f is one-to-one",
                "explanation": "A function f has an inverse function if and only if f is one-to-one (bijective onto its range)."
            },
            {
                "id": "question-9",
                "exercise": "Exercise 1.20 Q1",
                "question": "What is the inverse of the linear function f(x) = 4x − 7?",
                "options": ["f⁻¹(x) = (x − 7) / 4", "f⁻¹(x) = (x + 7) / 4", "f⁻¹(x) = 7x − 4", "f⁻¹(x) = 1 / (4x − 7)"],
                "correctAnswer": "B",
                "answerText": "f⁻¹(x) = (x + 7) / 4",
                "explanation": "Swapping x and y in y = 4x − 7 gives x = 4y − 7 ⇒ 4y = x + 7 ⇒ y = (x + 7) / 4."
            },
            {
                "id": "question-10",
                "exercise": "Exercise 1.20 Q3",
                "question": "Given f(x) = (2x + 1) / (x − 3) for x ≠ 3, what is f⁻¹(x)?",
                "options": ["(3x + 1) / (x − 2)", "(x − 3) / (2x + 1)", "(3x − 1) / (x + 2)", "(2x − 1) / (x + 3)"],
                "correctAnswer": "A",
                "answerText": "(3x + 1) / (x − 2)",
                "explanation": "Solving x = (2y + 1)/(y − 3) gives x(y − 3) = 2y + 1 ⇒ xy − 2y = 3x + 1 ⇒ y = (3x + 1)/(x − 2)."
            },
            {
                "id": "question-11",
                "exercise": "Exercise 1.20 Q5",
                "question": "If f(x) = x² + 5 with restricted domain x ≥ 0, what is f⁻¹(x)?",
                "options": ["√(x + 5)", "±√(x − 5)", "√(x − 5) for x ≥ 5", "x² − 5"],
                "correctAnswer": "C",
                "answerText": "√(x − 5) for x ≥ 5",
                "explanation": "Since x ≥ 0, taking the non-negative square root of y² = x − 5 yields f⁻¹(x) = √(x − 5) with domain Ran(f) = [5, ∞)."
            },
            {
                "id": "question-12",
                "exercise": "Exercise 1.21 Q1",
                "question": "The graph of y = f⁻¹(x) is the reflection of the graph of y = f(x) across which line?",
                "options": ["The x-axis", "The y-axis", "The line y = −x", "The line y = x"],
                "correctAnswer": "D",
                "answerText": "The line y = x",
                "explanation": "Interchanging coordinates (a, b) ↔ (b, a) reflects every point on the graph across the line y = x."
            },
            {
                "id": "question-13",
                "exercise": "Exercise 1.21 Q2",
                "question": "If the point (−2, 5) lies on the graph of a one-to-one function f, which point must lie on the graph of f⁻¹?",
                "options": ["(2, −5)", "(5, −2)", "(−5, 2)", "(−1/2, 1/5)"],
                "correctAnswer": "B",
                "answerText": "(5, −2)",
                "explanation": "Since f(−2) = 5, by definition of the inverse function f⁻¹(5) = −2, so (5, −2) lies on f⁻¹."
            },
            {
                "id": "question-14",
                "exercise": "Review Exercise Q12",
                "question": "If f is a one-to-one function and x ∈ Dom(f), what does (f⁻¹ ∘ f)(x) simplify to?",
                "options": ["1", "0", "x", "f(x)"],
                "correctAnswer": "C",
                "answerText": "x",
                "explanation": "By the inverse cancellation property, f⁻¹(f(x)) = x for every x in the domain of f."
            },
            {
                "id": "question-15",
                "exercise": "Review Exercise Q14",
                "question": "If f(x) = 3x − 1 and (f ∘ g)(x) = 6x + 5, what is g(x)?",
                "options": ["2x + 2", "2x + 6", "3x + 6", "2x − 2"],
                "correctAnswer": "A",
                "answerText": "2x + 2",
                "explanation": "f(g(x)) = 3g(x) − 1 = 6x + 5 ⇒ 3g(x) = 6x + 6 ⇒ g(x) = 2x + 2."
            }
        ],
    },
}


if __name__ == "__main__":
    for item_id, item_data in TRACK2_CONTENT.items():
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
        print(f"Generated PDF: {item_data['filename']}")

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(TRACK2_CONTENT, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Saved JSON: {OUT_JSON}")
