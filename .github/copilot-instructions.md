# KALAB Academy Permanent Copilot Instructions

## Master content source

- Master source path: `C:\Users\tgkal\Desktop\KALAB\CODING SKILL\PROGRAMMING PROJECTS\matric-prep-app\KALAB ACADEMY\ALL IN ONE`
- Gold reference path: `C:\Users\tgkal\Desktop\KALAB\CODING SKILL\PROGRAMMING PROJECTS\matric-prep-app\KALAB ACADEMY\the example`
- Math Track 1 is the exact code and visual template for every future track and unit.

## Math Track 1 template

Use the rebuilt Math Track 1 for:

- the dark slate header banner (`#0f172a`);
- the light blue overview and curriculum roadmap card (`#eff6ff`);
- blue definition/theorem boxes (`#eff6ff` background, `#2563eb` border);
- green textbook worked-example boxes (`#f0fdf4` background, `#16a34a` border);
- amber special-case or strategy boxes (`#fffbeb` background, `#d97706` border);
- dark-header reference tables;
- crisp, accessible inline SVG diagrams;
- clean Unicode mathematics symbols including `ℕ, 𝕎, ℤ, ℚ, ℝ, ∈, ∉, ⊆, ⊂, ∪, ∩, ∅, ≤, ≥, ≠, ±, √, Δ`.

## Lesson rules

Every future track/unit lesson must:

1. use Math Track 1's exact Style A layout;
2. provide full textbook depth rather than summaries;
3. include 2–3 step-by-step worked examples per sub-topic;
4. include clear inline SVG diagrams where visual reasoning is useful;
5. include a named Unified Practice Check;
6. include a 15-question unit quiz;
7. use vertical A, B, C, D options;
8. randomize correct-answer positions;
9. keep step-by-step explanations hidden until the student answers or completes the quiz as the current Math Track 1 pattern requires;
10. provide a working `View / Download PDF` link in `client/public/pdfs/`.

The initial units covered by Math Track 1 are:

- Unit 1.1: Sets & Set Operations
- Unit 1.2: The Real Number System
- Unit 1.3: Linear & Non-Linear Equations
- Unit 1.4: Inequalities

## Mandatory pre-completion verification checklist

Before completing or publishing any future Math track or other subject:

- Diff every unit against the approved Style A template and confirm no later unit is left with old/incomplete formatting, data, diagrams, tables, or components.
- Confirm every lesson, unit quiz, and mastery test has working **← Previous** and **Next →** buttons in the correct sequential order.
- Verify every Track Mastery Test contains exactly 30 questions; standalone subject mock tests contain 60 questions each.
- Build and inspect the rendered app; verify lesson depth, Unified Practice Checks with answers, quiz/test counts, vertical A–D choices, varied correct-answer positions, hidden-until-answered explanations, and working PDF links.

The Track 1 audit caught three release-blocking misses that must not recur: Units 1.2–1.4 were left in old formatting, Previous/Next buttons were omitted, and the Track 1 Mastery Test remained at 16 questions instead of 30.

## Strict mock-test subject list

Mock tests exist only for these 12 subjects:

1. Social Math
2. Natural Math
3. Social English
4. Natural English
5. Physics
6. Chemistry
7. Biology
8. SAT Social
9. SAT Natural
10. Economics
11. Geography
12. History

Do not add mock-test subjects outside this list.

## Mock-test production rules

- Each of the 12 subjects must contain 6 to 10 full mock tests.
- Every mock test must contain exactly 60 multiple-choice questions.
- Use only A, B, C, D options in a vertical layout.
- Randomize correct-answer positions.
- Hide step-by-step explanations until the student selects an answer or completes the test, following the Track 1 interaction pattern.
- Extract past questions from `ALL IN ONE`.
- Remove outdated questions that do not align with the new 2024 Ethiopian curriculum.
- Use the 2024 curriculum textbooks and `ALL IN ONE` source material to generate replacement questions whenever needed to reach 6–10 complete 60-question tests per subject.
