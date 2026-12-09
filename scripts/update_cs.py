import os
from pathlib import Path

p = Path("client/src/curriculumData.js/curriculumData.js")
txt = p.read_text(encoding="utf-8")

replacements = [
    ('{ id: "CS_T1_1_Q1", type: "quiz", title: "⚡ Quiz 1.1: Variables, Types & Basic Expressions" }',
     '{ id: "CS_T1_1_PA1", type: "lesson", title: "💻 Practical Assignment 1.1: Variables, Types & Interactive Calculator" }'),
    ('{ id: "CS_T1_2_Q1", type: "quiz", title: "⚡ Quiz 1.2: Conditionals, Boolean Logic & Exception Handling" }',
     '{ id: "CS_T1_2_PA1", type: "lesson", title: "💻 Practical Assignment 1.2: Grade Evaluator & Safe Input Validator" }'),
    ('{ id: "CS_T1_3_Q1", type: "quiz", title: "⚡ Quiz 1.3: Loops & Iteration Patterns" }',
     '{ id: "CS_T1_3_PA1", type: "lesson", title: "💻 Practical Assignment 1.3: Number Analyzer & Pattern Generator" }'),
    ('{ id: "CS_T1_4_Q1", type: "quiz", title: "⚡ Quiz 1.4: Functions, Return Values & Scope" }',
     '{ id: "CS_T1_4_PA1", type: "lesson", title: "💻 Practical Assignment 1.4: Modular Math & Utility Toolkit" }'),
    ('{ id: "CS_T1_TEST", type: "test", title: "🏆 Track 1 Mastery Test: Python Foundations & Control Flow" }',
     '{ id: "CS_T1_PROJ", type: "lesson", title: "🚀 Track 1 Project: Student Gradebook & CLI Study Tracker" }'),
]

for old, new in replacements:
    assert old in txt, f"Not found: {old}"
    txt = txt.replace(old, new, 1)

p.write_text(txt, encoding="utf-8")
print("Updated CS_T1 in curriculumData.js")
print("LESSONS_DIR:", os.listdir("client/src/lessons"))
