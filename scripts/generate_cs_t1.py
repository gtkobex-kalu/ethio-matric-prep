import json
from pathlib import Path
from kalab_builder import ROOT, save_track_content

CS_T1_CONTENT = {
    "CS_T1_1_L1": {
        "filename": "CS_Track1_Unit1_1_Lesson1_DataTypes_Casting.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Unit 1.1: Data Types, Variables & Basic Expressions",
        "subtitle": "Lesson 1.1.1: Values, Data Types (int, float, str, bool), and Type Conversion",
        "pages": [
            "Part 1: Core Python Data Types\n1. Values and Built-in Primitive Types\nA value is a fundamental piece of data that a program manipulates, such as 42, 3.14, or 'Mekelle'. Every value in Python belongs to a specific data type:\n• int (Integer): Whole numbers without a decimal point (e.g., -15, 0, 2026).\n• float (Floating-Point Number): Numbers with a decimal point or scientific notation (e.g., 98.6, -0.5, 1.5e3).\n• str (String): An ordered sequence of characters enclosed in single ('...') or double quotes (e.g., 'KALAB Academy').\n• bool (Boolean): Logical truth values—strictly True or False (capitalized in Python).\n2. Checking Types with type()\nUse type(value) to inspect the data type of any object:\n• type(18) -> <class 'int'>\n• type(89.5) -> <class 'float'>\n• type('18') -> <class 'str'> (Note: quotes make '18' text, not a number!)",
            "Part 2: Explicit Type Conversion (Casting)\n1. Why Type Conversion Matters\nPython does not automatically add a str and an int ('Score: ' + 95 raises a TypeError). Explicit casting converts values between compatible types:\n• int(x): Converts numeric strings like '42' or truncates floats toward zero (int(3.99) -> 3, int(-2.8) -> -2).\n• float(x): Converts integers or decimal strings into floats (float(7) -> 7.0, float('88.5') -> 88.5).\n• str(x): Converts any value into its string representation (str(100) -> '100').\n• bool(x): Converts empty/zero values (0, 0.0, '', None) to False and all non-empty/non-zero values to True.\n2. Worked Examples & Common Pitfalls\n• int('3.14') raises ValueError! Convert to float first: int(float('3.14')) -> 3.\n• '5' + '3' produces '53' (string concatenation), whereas int('5') + int('3') produces 8.\nLESSON 1.1.1 PRACTICE CHECK\n1. What is the output and data type of int(-4.9) + float('2')?\n2. Why does int('95.5') fail, and how do you fix it in one expression?\n3. What does bool('0') evaluate to in Python?"
        ],
        "inlineAnswers": [
            "1) -2.0 (<class 'float'>) because int(-4.9) is -4 and float('2') is 2.0  |  2) int() cannot parse a decimal point in a string; fix with int(float('95.5')) -> 95  |  3) True, because '0' is a non-empty string."
        ],
    },
    "CS_T1_1_L2": {
        "filename": "CS_Track1_Unit1_1_Lesson2_Variables_Operators_IO.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Unit 1.1: Data Types, Variables & Basic Expressions",
        "subtitle": "Lesson 1.1.2: Variables, Arithmetic/String Operators, input(), and Comments",
        "pages": [
            "Part 1: Variables, Naming Rules & Operators\n1. Assignment and Identifier Rules\nA variable binds a name to a value using the assignment operator (=): student_gpa = 92.5.\n• Identifiers must start with a letter (a-z, A-Z) or underscore (_), followed by letters, digits, or underscores.\n• Identifiers are case-sensitive (score != Score) and cannot be Python reserved keywords (if, for, while, def, class, return).\n2. Python Arithmetic & String Operators (Precedence: PEMDAS)\n• + (Addition), - (Subtraction), * (Multiplication), / (True Division—always returns a float, e.g., 10 / 2 -> 5.0).\n• // (Floor Division—quotient rounded down to nearest integer, e.g., 17 // 5 -> 3, -7 // 2 -> -4).\n• % (Modulus—remainder after division, e.g., 17 % 5 -> 2; x % 2 == 0 tests if x is even).\n• ** (Exponentiation—right-associative, e.g., 2 ** 3 ** 2 -> 2 ** 9 = 512).\n• String operators: + concatenates ('Hi ' + 'Kalab'), * repeats ('=' * 10).",
            "Part 2: User Input (input()), Formatted Output & Comments\n1. Reading Input Safely\n• input(prompt) pauses execution, displays prompt, and ALWAYS returns a str—even if the user types digits.\n• Numeric input pattern: age = int(input('Enter age: ')) or price = float(input('Enter price: ')).\n2. Formatted Strings (f-strings) & Comments\n• f-strings embed expressions directly inside braces: print(f'Average: {total / count:.2f}%').\n• Single-line comments start with # and are ignored by the Python interpreter.\nLESSON 1.1.2 PRACTICE CHECK\n1. Evaluate: 20 - 3 * 2 ** 2 + 15 // 4\n2. What is the value and type of 12 / 4 in Python 3?\n3. Write one Python statement that reads a radius from the user and prints the circle area (pi = 3.14159) rounded to 2 decimal places."
        ],
        "inlineAnswers": [
            "1) 20 - 3 * 4 + 3 = 20 - 12 + 3 = 11  |  2) 3.0 (<class 'float'>)  |  3) r = float(input('Radius: ')); print(f'Area: {3.14159 * r ** 2:.2f}')"
        ],
    },
    "CS_T1_1_PA1": {
        "filename": "CS_Track1_Unit1_1_PracticalAssignment1.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Practical Assignment 1.1: Variables, Types & Interactive Calculator",
        "subtitle": "Hands-On Lab: Building a Multi-Formula Student & Finance Calculator",
        "pages": [
            "Part 1: Assignment Specifications & Requirements\nObjective: Apply variables, explicit type conversion, arithmetic operators (/, //, %, **), input(), and f-string formatting to build a clean CLI calculator script named calculator_toolkit.py.\nTask 1 — Exam Percentage & Weighted Average Calculator:\n• Prompt the user for their full name (str) and scores out of 100 in 3 subjects: Mathematics, Physics, and Computer Science (float).\n• Compute total_score, average_score, and percentage_rounded to 2 decimal places.\nTask 2 — Time & Unit Converter (Floor Division & Modulus):\n• Prompt the user for total study minutes as an integer (e.g., 195).\n• Use // and % to convert total minutes into exact hours and remaining minutes (e.g., 195 minutes = 3 hours and 15 minutes).\nTask 3 — Compound Interest Estimator:\n• Prompt for principal P, annual rate r (in %), and years t. Compute A = P * (1 + r / 100) ** t.",
            "Part 2: Sample Run, Edge Cases & Verification Rubric\nExpected Terminal Output Format:\n  Enter student name: Kalab\n  Math score: 94.5 | Physics score: 91.0 | CS score: 98.0\n  Total: 283.50 / 300 | Average: 94.50%\n  Study Duration (mins): 195 -> 3 hr(s) 15 min(s)\nVerification Checklist (Self-Test Before Moving to Unit 1.2):\n1. Did you cast every numeric input() with int() or float() so no string concatenation bugs occur?\n2. Does 120 minutes output '2 hr(s) 0 min(s)' using // 60 and % 60?\n3. Are all monetary and average outputs formatted cleanly to 2 decimal places using :.2f?"
        ],
        "inlineAnswers": [
            "Reference Solution Snippet: mins = int(input('Minutes: ')); hrs, rem = mins // 60, mins % 60; print(f'{hrs} hr(s) {rem} min(s)')"
        ],
    },
    "CS_T1_2_L1": {
        "filename": "CS_Track1_Unit1_2_Lesson1_Booleans_Operators.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Unit 1.2: Conditional Execution & Logic",
        "subtitle": "Lesson 1.2.1: Boolean Values, Comparison Operators, and Logical Operators (and, or, not)",
        "pages": [
            "Part 1: Comparison Operators & Chained Comparisons\n1. Six Comparison Operators (Always Return bool)\n• == (Equal to — never confuse with = assignment!)\n• != (Not equal to)\n• < (Less than), <= (Less than or equal to), > (Greater than), >= (Greater than or equal to)\n2. Chained Comparisons in Python\nPython allows mathematical chained comparisons: 85 <= score <= 100 is equivalent to (85 <= score) and (score <= 100).",
            "Part 2: Logical Operators, Truth Tables & Short-Circuit Evaluation\n1. Precedence Order: not -> and -> or\n• not x: Reverses truth value (not True -> False).\n• x and y: True ONLY when both x and y are True.\n• x or y: True when AT LEAST ONE of x or y is True.\n2. Short-Circuit Evaluation\n• In A and B, if A is False, Python stops immediately and does not evaluate B.\n• In A or B, if A is True, Python stops immediately and does not evaluate B. This prevents runtime errors like divisor != 0 and (total / divisor > 5).\nLESSON 1.2.1 PRACTICE CHECK\n1. Evaluate: not (5 > 3) or (4 == 4 and 2 != 2)\n2. Write a boolean expression that is True if year is divisible by 4 AND not divisible by 100, OR divisible by 400."
        ],
        "inlineAnswers": [
            "1) False or (True and False) -> False or False -> False  |  2) (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)"
        ],
    },
    "CS_T1_2_L2": {
        "filename": "CS_Track1_Unit1_2_Lesson2_Conditionals.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Unit 1.2: Conditional Execution & Logic",
        "subtitle": "Lesson 1.2.2: if, elif, else, and Nested Conditionals",
        "pages": [
            "Part 1: Conditional Branching & Indentation\n1. Structure of an if / elif / else Chain\nPython uses 4-space indentation to define code blocks. In an if / elif / else chain, Python tests conditions from top to bottom and executes ONLY the FIRST branch whose condition is True:\nif score >= 90:\n    grade = 'A'\nelif score >= 80:\n    grade = 'B'\nelif score >= 70:\n    grade = 'C'\nelse:\n    grade = 'F'\n2. Ordering Bug Warning\nIf you put if score >= 70 first, a score of 95 would match >= 70 and get 'C'! Always order range checks from most specific/highest threshold to broadest.",
            "Part 2: Nested Conditionals vs. Flat Guard Clauses\n• A conditional inside another conditional is nested. Prefer flat elif chains or logical operators (and/or) when possible to keep code readable.\n• Guard clause pattern: Check invalid states first (e.g., if score < 0 or score > 100: print('Invalid')) before main logic.\nLESSON 1.2.2 PRACTICE CHECK\n1. What does the code print when x = 15?\n   if x % 3 == 0: print('Three')\n   elif x % 5 == 0: print('Five')\n   else: print('Other')\n2. How does changing elif to a second if change the output for x = 15?"
        ],
        "inlineAnswers": [
            "1) Prints only 'Three' because elif is skipped once the first if succeeds  |  2) Prints both 'Three' and 'Five' on separate lines because two independent if statements are both tested."
        ],
    },
    "CS_T1_2_L3": {
        "filename": "CS_Track1_Unit1_2_Lesson3_Try_Except.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Unit 1.2: Conditional Execution & Logic",
        "subtitle": "Lesson 1.2.3: Handling Runtime Errors Safely with try and except",
        "pages": [
            "Part 1: Why Programs Crash & Exception Types\n1. Syntax Errors vs. Runtime Exceptions\n• SyntaxError occurs before the program runs (e.g., missing colon :).\n• Runtime Exceptions happen during execution on bad input or edge cases:\n  - ValueError: int('abc')\n  - ZeroDivisionError: 10 / 0\n  - TypeError: '5' + 2",
            "Part 2: Defensive Coding with try / except / else\n1. Catching Specific Exceptions\ntry:\n    num = int(input('Enter an integer: '))\n    result = 100 / num\nexcept ValueError:\n    print('Please enter digits only.')\nexcept ZeroDivisionError:\n    print('Cannot divide by zero.')\nelse:\n    print(f'100 / {num} = {result}')\n• Always catch specific exception types (ValueError, ZeroDivisionError) rather than bare except: so real bugs are not hidden.\nLESSON 1.2.3 PRACTICE CHECK\n1. Which exception is raised by float('ninety')?\n2. In a try / except / else block, when does the else block execute?"
        ],
        "inlineAnswers": [
            "1) ValueError  |  2) Only when the try block finishes without raising any exception."
        ],
    },
    "CS_T1_2_PA1": {
        "filename": "CS_Track1_Unit1_2_PracticalAssignment2.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Practical Assignment 1.2: Grade Evaluator & Safe Input Validator",
        "subtitle": "Hands-On Lab: Fault-Tolerant Scholarship & Matric Eligibility Checker",
        "pages": [
            "Part 1: Assignment Specifications\nObjective: Build grade_evaluator.py using chained conditionals, boolean logic (and/or/not), and try/except error handling.\nRequirements:\n1. Safe Input Parsing: Read a student's numeric exam score (0-100) and attendance percentage (0-100) inside a try/except ValueError block. If non-numeric input is entered, print a clear error message and exit cleanly.\n2. Range Validation: Reject scores outside 0-100 or attendance outside 0-100.\n3. Letter Grade & Honors Classification:\n   • 90-100 -> 'A' (Distinction), 80-89.99 -> 'B' (Merit), 70-79.99 -> 'C' (Satisfactory), 60-69.99 -> 'D' (Pass), Below 60 -> 'F' (Fail).\n   • Scholarship Flag: Eligible ONLY if score >= 85 and attendance >= 90.",
            "Part 2: Edge-Case Test Matrix\nTest your script against all 5 boundary inputs:\n• Input 'eighty' -> Handled by except ValueError (no traceback crash).\n• Input score = 105 -> Prints 'Invalid range: score must be between 0 and 100.'\n• Input score = 90, attendance = 88 -> Grade 'A', Scholarship Eligible: False.\n• Input score = 85, attendance = 90 -> Grade 'B', Scholarship Eligible: True.\n• Input score = 59.9 -> Grade 'F', Scholarship Eligible: False."
        ],
        "inlineAnswers": [
            "Key Guard Pattern: if not (0 <= score <= 100 and 0 <= attendance <= 100): print('Out of range')"
        ],
    },
    "CS_T1_3_L1": {
        "filename": "CS_Track1_Unit1_3_Lesson1_While_Loops.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Unit 1.3: Loops & Iteration",
        "subtitle": "Lesson 1.3.1: while Loops, break, and continue",
        "pages": [
            "Part 1: Condition-Controlled Iteration (while)\n1. Anatomy of a while Loop\nA while loop repeats as long as its boolean condition remains True:\ncount = 5\nwhile count > 0:\n    print(count)\n    count -= 1  # State update prevents an infinite loop!\n• Always ensure loop variables move toward terminating the condition; otherwise an infinite loop occurs.",
            "Part 2: Sentinel Loops, break, and continue\n• break: Immediately exits the innermost enclosing loop.\n• continue: Skips the remaining statements in the current iteration and jumps straight to the next loop condition check.\n• Sentinel Pattern: Read user entries until a sentinel value (like 'done' or -1) is entered:\nwhile True:\n    line = input('Enter score (or done): ')\n    if line == 'done':\n        break\nLESSON 1.3.1 PRACTICE CHECK\n1. What does this print?\n   n = 0\n   while n < 6:\n       n += 1\n       if n % 2 == 0: continue\n       print(n, end=' ')\n2. What happens if n += 1 is placed AFTER the continue statement?"
        ],
        "inlineAnswers": [
            "1) 1 3 5  |  2) Infinite loop when n reaches 2 because continue skips n += 1 forever."
        ],
    },
    "CS_T1_3_L2": {
        "filename": "CS_Track1_Unit1_3_Lesson2_For_Loops_Patterns.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Unit 1.3: Loops & Iteration",
        "subtitle": "Lesson 1.3.2: for Loops, range(), and Accumulator Patterns",
        "pages": [
            "Part 1: Definite Iteration with for and range()\n1. range(start, stop, step)\n• range(5) -> 0, 1, 2, 3, 4 (stop is always excluded!).\n• range(2, 10, 2) -> 2, 4, 6, 8.\n• range(10, 0, -3) -> 10, 7, 4, 1.\n2. Iterating Over Strings and Collections\nfor ch in 'KALAB':\n    print(ch)",
            "Part 2: Standard Loop Accumulator Patterns\n1. Counting Pattern: count = 0; increment count += 1 when condition holds.\n2. Summing Pattern: total = 0; add total += x on each item.\n3. Finding Maximum / Minimum: Initialize best = None; on the first item (best is None) or when x > best, update best = x.\nLESSON 1.3.2 PRACTICE CHECK\n1. How many numbers are generated by range(3, 15, 3)? List them.\n2. Why is initializing max_val = None safer than max_val = 0 when finding the largest number in a list of negative numbers?"
        ],
        "inlineAnswers": [
            "1) 4 numbers: 3, 6, 9, 12  |  2) If all inputs are negative (e.g., -10, -4, -7), initializing max_val = 0 would wrongly return 0 instead of -4."
        ],
    },
    "CS_T1_3_PA1": {
        "filename": "CS_Track1_Unit1_3_PracticalAssignment3.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Practical Assignment 1.3: Number Analyzer & Pattern Generator",
        "subtitle": "Hands-On Lab: Sentinel Input Loops, Prime Checker & Multiplication Table",
        "pages": [
            "Part 1: Assignment Specifications\nObjective: Build number_analyzer.py combining while sentinel loops, for/range() loops, and accumulator patterns.\nPart A — Sentinel Statistics Engine:\n• Repeatedly prompt the user for integers until they type 'done'. Ignore non-integer inputs using try/except and continue.\n• Track and display: count of valid numbers, sum, average, minimum, and maximum.\nPart B — Prime Number Tester & Multiplication Grid:\n• Prompt for a positive integer n >= 2 and use a for loop from 2 to int(n ** 0.5) + 1 to test if n is prime.\n• Print an n x n formatted multiplication table using nested for loops.",
            "Part 2: Verification & Algorithm Hints\n• Optimization Hint: A composite number n always has at least one factor <= sqrt(n), so checking divisors up to int(n ** 0.5) + 1 runs in O(sqrt(n)) time.\n• Edge Case: If the user types 'done' immediately with zero numbers entered, print 'No valid numbers entered' instead of dividing by zero."
        ],
        "inlineAnswers": [
            "Prime Check Loop: is_prime = n > 1 and all(n % d != 0 for d in range(2, int(n**0.5) + 1))"
        ],
    },
    "CS_T1_4_L1": {
        "filename": "CS_Track1_Unit1_4_Lesson1_Functions_Return.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Unit 1.4: Functions & Scope",
        "subtitle": "Lesson 1.4.1: Defining Functions (def), Parameters, Arguments, and Return Values",
        "pages": [
            "Part 1: Defining & Calling Functions\n1. Function Syntax & Docstrings\ndef calculate_bmi(weight_kg, height_m):\n    # Return Body Mass Index rounded to 2 decimal places\n    return round(weight_kg / (height_m ** 2), 2)\n• Parameters are variable names in the def header (weight_kg, height_m); arguments are actual values passed at call time (65, 1.75).\n• Default parameter values: def greet(name, greeting='Selam'): allows greet('Kalab') or greet('Kalab', 'Hello').",
            "Part 2: return vs. print() (Fruitful vs. Void Functions)\n• A fruitful function uses return to send a computed value back to the caller so it can be stored in variables or reused in expressions.\n• A function without return (or bare return) implicitly returns None. Printing inside a function does NOT return a value!\nLESSON 1.4.1 PRACTICE CHECK\n1. What does total = add(3, 4) * 2 produce if add(a, b) uses print(a + b) instead of return a + b?\n2. Where must default parameters appear relative to non-default parameters in a def signature?"
        ],
        "inlineAnswers": [
            "1) TypeError: unsupported operand type(s) for *: 'NoneType' and 'int', because add() returns None  |  2) All default parameters must come AFTER all non-default parameters."
        ],
    },
    "CS_T1_4_L2": {
        "filename": "CS_Track1_Unit1_4_Lesson2_Scope_Modules_Recursion.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Unit 1.4: Functions & Scope",
        "subtitle": "Lesson 1.4.2: Local vs. Global Scope, Modules (import), and Recursion Basics",
        "pages": [
            "Part 1: Variable Scope (LEGB Rule) & Standard Modules\n1. Local vs. Global Variables\n• Variables created inside a function are LOCAL to that function and destroyed when it returns.\n• Python resolves names in LEGB order: Local -> Enclosing -> Global -> Built-in.\n• Assigning to a global variable name inside a function creates a separate local variable unless declared global (avoid global mutation; pass parameters and return values instead).\n2. Importing Standard Library Modules\n• import math -> math.sqrt(49), math.gcd(24, 36), math.pi.\n• from random import randint -> randint(1, 100).",
            "Part 2: Recursion Basics (Base Case & Recursive Step)\n1. How Recursion Works\nA recursive function calls itself on a smaller subproblem and MUST have:\n• Base Case: Stops recursion without calling itself (prevents RecursionError).\n• Recursive Step: Reduces the input toward the base case.\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\nLESSON 1.4.2 PRACTICE CHECK\n1. Trace factorial(4): what are the 4 return values from bottom to top?\n2. What exception does Python raise if a recursive function lacks a reachable base case?"
        ],
        "inlineAnswers": [
            "1) factorial(1)=1 -> factorial(2)=2 -> factorial(3)=6 -> factorial(4)=24  |  2) RecursionError: maximum recursion depth exceeded"
        ],
    },
    "CS_T1_4_PA1": {
        "filename": "CS_Track1_Unit1_4_PracticalAssignment4.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Practical Assignment 1.4: Modular Math & Utility Toolkit",
        "subtitle": "Hands-On Lab: Reusable Pure Functions, Importable Module & Recursion",
        "pages": [
            "Part 1: Assignment Specifications\nObjective: Create a reusable Python module math_utils.py containing pure, documented functions with zero global variables.\nRequired Functions:\n1. is_prime(n: int) -> bool: Returns True if n is prime, False otherwise.\n2. gcd(a: int, b: int) -> int: Recursive Euclidean algorithm (base case: if b == 0: return abs(a); recursive step: return gcd(b, a % b)).\n3. fibonacci(n: int) -> int: Returns the nth Fibonacci number (n >= 0) with clear base cases for n == 0 and n == 1.\n4. letter_grade(score: float) -> str: Returns 'A', 'B', 'C', 'D', or 'F'.",
            "Part 2: Module Guard & Unit Verification\n• Protect test code at the bottom of math_utils.py using the standard module guard (if __name__ == '__main__':) with assert statements for gcd(48, 18) == 6, is_prime(29) is True, and fibonacci(7) == 13.\n• Verify that importing math_utils from another file runs silent without printing test output."
        ],
        "inlineAnswers": [
            "Euclidean GCD: def gcd(a, b): return abs(a) if b == 0 else gcd(b, a % b)"
        ],
    },
    "CS_T1_PROJ": {
        "filename": "CS_Track1_Capstone_Project_Gradebook_CLI.pdf",
        "kind": "lesson",
        "track": "Computer Science Track 1: Python Foundations & Control Flow",
        "heading": "Track 1 Capstone Project: Student Gradebook & CLI Study Tracker",
        "subtitle": "End-of-Track Project Integrating Data Types, Conditionals, Loops, Exceptions & Functions",
        "pages": [
            "Part 1: Project Architecture & Core Features\nGoal: Build a complete, crash-proof command-line application (gradebook_cli.py) that manages student subject grades and calculates Track 1 GPA, Honors standing, and study recommendations.\nRequired Functional Modules:\n1. Main Menu Loop (while True): Option 1 Add Student Subject Score, Option 2 View Summary Report (Total, Average, Highest, Lowest, Letter Grade), Option 3 Calculate Target Score Needed on Final Exam, Option 4 Exit.\n2. Input Validation Layer (try / except + Conditionals): Reject non-numeric scores and numbers outside 0-100 without crashing.\n3. Pure Calculation Functions: compute_average(total, count), get_letter_grade(avg), get_honors_status(avg), and needed_final_score(current_avg, current_weight, target_avg).",
            "Part 2: Milestones, Sample Session & Completion Criteria\nMilestone 1: Implement all pure helper functions and test each with assert statements.\nMilestone 2: Build the menu-driven while loop and connect each option cleanly.\nMilestone 3: Handle edge cases (viewing report when 0 subjects are entered; target final score > 100 flagged as 'Mathematically unreachable—adjust target').\nFormula for Option 3:\n• needed = (target_avg - current_avg * (1 - final_weight)) / final_weight\nTrack 1 Completion Criteria:\n• Zero global state mutations, 100% crash-free input handling, and clean modular functions."
        ],
        "inlineAnswers": [
            "Target Final Formula: needed = (target_avg - current_avg * (1 - w)) / w (e.g., if current=84, w=0.40, target=90 -> needed = (90 - 84*0.6)/0.4 = 99.0)"
        ],
    },
}

save_track_content(CS_T1_CONTENT, "csTrack1PdfContent.json")
t1_path = ROOT / "client" / "src" / "lessons" / "track1PdfContent.json"
existing = json.loads(t1_path.read_text(encoding="utf-8")) if t1_path.exists() else {}
existing.update(CS_T1_CONTENT)
t1_path.write_text(json.dumps(existing, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Merged {len(CS_T1_CONTENT)} CS Track 1 items into track1PdfContent.json (total items: {len(existing)})")
