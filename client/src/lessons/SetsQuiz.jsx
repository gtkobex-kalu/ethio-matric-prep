import { useState } from 'react'

const PDF_PATH = '/pdfs/Track1_Foundations_Numbers_Algebra.pdf'
const LETTERS = ['A', 'B', 'C', 'D']

const QUESTIONS = [
  {
    id: 'quiz-1-1-question-1',
    exercise: 'Exercise 1.1 Q1',
    question:
      'Which of the following collections is a well-defined set?',
    options: [
      'A collection of efficient doctors in Black Lion Hospital.',
      'A collection of hardworking teachers in a school.',
      'A collection of all natural numbers less than 100.',
      'A collection of beautiful girls in your class.',
    ],
    correctAnswer: 'C',
    explanation: [
      'Natural numbers less than 100 ({1, 2, ..., 99}) are clearly defined without subjective judgment; "efficient," "hardworking," and "beautiful" are subjective.',
    ],
  },
  {
    id: 'quiz-1-1-question-2',
    exercise: 'Exercise 1.2 Q4c',
    question: 'Express the set C = {1, 4, 9, 16, 25} using the set-builder method.',
    options: [
      'C = { x | x = n² and n ∈ ℕ, n ≤ 5 }',
      'C = { x | x ∈ ℕ and 1 ≤ x ≤ 25 }',
      'C = { 2x | x ∈ 𝕎 and x < 5 }',
      'C = { x | x ∈ ℤ and x² < 25 }',
    ],
    correctAnswer: 'A',
    explanation: [
      'The elements 1, 4, 9, 16, 25 are the squares of the first five natural numbers:',
      'C = { x | x = n² and n ∈ ℕ, n ≤ 5 }.',
    ],
  },
  {
    id: 'quiz-1-1-question-3',
    exercise: 'Exercise 1.3 Q1',
    question: 'Which of the following is an empty set?',
    options: [
      'B = { 0 }',
      'D = { x | x ∈ ℤ and x < −1 }',
      'A = { x | x ∈ ℕ and 5 < x < 6 }',
      'E = { x | x is an even prime number }',
    ],
    correctAnswer: 'C',
    explanation: [
      'There is no natural number strictly between 5 and 6, so A = ∅.',
      'Note that {0} contains one element, and 2 is an even prime number.',
    ],
  },
  {
    id: 'quiz-1-1-question-4',
    exercise: 'Exercise 1.4 Q2',
    question:
      'How many subsets and proper subsets does the set H = {1, 3, 5} have, respectively?',
    options: [
      '6 subsets and 5 proper subsets',
      '8 subsets and 6 proper subsets',
      '3 subsets and 2 proper subsets',
      '8 subsets and 7 proper subsets',
    ],
    correctAnswer: 'D',
    explanation: [
      'Since n(H) = 3, the number of subsets is 2³ = 8 and the number of proper subsets is 2³ − 1 = 7.',
    ],
  },
  {
    id: 'quiz-1-1-question-5',
    exercise: 'Exercise 1.6 Q3a',
    question:
      'Let U = {x | x ∈ ℕ, x ≤ 10}. When A = {2, 5, 9} and B = {1, 5, 6, 8}, find A′ ∩ B′.',
    options: [
      '{ 3, 4, 7, 10 }',
      '{ 1, 2, 5, 6, 8, 9 }',
      '{ 5 }',
      '{ 1, 2, 3, 4, 6, 7, 8, 9, 10 }',
    ],
    correctAnswer: 'A',
    explanation: [
      'By De Morgan’s Law, A′ ∩ B′ = (A ∪ B)′.',
      'Within U, A ∪ B = {1, 2, 5, 6, 8, 9}, so U \\ {1, 2, 5, 6, 8, 9} = {3, 4, 7, 10}.',
    ],
  },
  {
    id: 'quiz-1-1-question-6',
    exercise: 'Exercise 1.8 Q1',
    question:
      'Given A = {0, 2, 3, 4, 5} and B = {0, 1, 2, 3, 5, 7, 9}, find the symmetric difference A Δ B.',
    options: [
      '{ 0, 2, 3, 5 }',
      '{ 1, 4, 7, 9 }',
      '{ 4 }',
      '{ 0, 1, 2, 3, 4, 5, 7, 9 }',
    ],
    correctAnswer: 'B',
    explanation: [
      'A \\ B = {4} and B \\ A = {1, 7, 9}.',
      'Taking their union gives A Δ B = {1, 4, 7, 9}.',
    ],
  },
  {
    id: 'quiz-1-1-question-7',
    exercise: 'Exercise 1.9 Q2',
    question:
      'If A × B = { (7, 6), (7, 4), (5, 4), (5, 6), (1, 4), (1, 6) }, find sets A and B.',
    options: [
      'A = {4, 6} and B = {1, 5, 7}',
      'A = {7, 5, 1} and B = {6, 4}',
      'A = {1, 4, 5} and B = {6, 7}',
      'A = {7, 4} and B = {5, 6, 1}',
    ],
    correctAnswer: 'B',
    explanation: [
      'Set A is the set of first components {7, 5, 1}, and set B is the set of second components {6, 4}.',
    ],
  },
  {
    id: 'quiz-1-1-question-8',
    exercise: 'Review Exercise Q8',
    question:
      'Let U = {1, 2, 3, ..., 10}, A = {1, 3, 5, 7}, and B = {1, 2, 3, 4}. Evaluate U \\ (A Δ B).',
    options: [
      '{ 2, 4, 5, 7 }',
      '{ 1, 3 }',
      '{ 6, 8, 9, 10 }',
      '{ 1, 3, 6, 8, 9, 10 }',
    ],
    correctAnswer: 'D',
    explanation: [
      'First find A Δ B = (A \\ B) ∪ (B \\ A) = {5, 7} ∪ {2, 4} = {2, 4, 5, 7}.',
      'Removing these from U = {1, ..., 10} leaves {1, 3, 6, 8, 9, 10}.',
    ],
  },
  {
    id: 'quiz-1-1-question-9',
    exercise: 'Review Exercise Q10',
    question:
      'Let A = {3, 7, a²} and B = {2, 4, a + 1, a + b} with integer elements. If A ∩ B = {4, 7}, find a and b.',
    options: [
      'a = −2 and b = 9',
      'a = 2 and b = 5',
      'a = 2 and b = 2',
      'a = 4 and b = 3',
    ],
    correctAnswer: 'A',
    explanation: [
      'Since 4 ∈ A, a² = 4, so a = ±2.',
      'If a = 2, then a + 1 = 3 would also be in A ∩ B, contradicting A ∩ B = {4, 7}. Thus a = −2.',
      'Since a + b = 7, −2 + b = 7, so b = 9.',
    ],
  },
  {
    id: 'quiz-1-1-question-10',
    exercise: 'Review Exercise Q11b',
    question:
      'In a survey of 200 students in Motta Secondary School, 90 are in Nature club, 31 are in Mini-media club, and 21 are in both clubs. How many students are NOT members of either club?',
    options: ['100', '121', '79', '142'],
    correctAnswer: 'A',
    explanation: [
      'Members in either club: n(N ∪ M) = 90 + 31 − 21 = 100.',
      'Students in neither club: 200 − 100 = 100.',
    ],
  },
  {
    id: 'quiz-1-1-question-11',
    exercise: 'Unified Study Guide Q11',
    question: 'Which operation corresponds to the phrase "Only A" (A but not B)?',
    options: ['Intersection (A ∩ B)', 'Difference (A − B)', 'Union (A ∪ B)', 'Complement of union'],
    correctAnswer: 'B',
    explanation: [
      '"Only A" means elements in A that are not in B.',
      'This region is written as A − B.',
    ],
  },
  {
    id: 'quiz-1-1-question-12',
    exercise: 'Unified Study Guide Q12',
    question: 'What is the proper-subset count for a set with 3 elements?',
    options: ['9', '8', '7', '6'],
    correctAnswer: 'C',
    explanation: [
      'A 3-element set has 2³ = 8 subsets in total.',
      'Exclude the set itself, giving 8 − 1 = 7 proper subsets.',
    ],
  },
  {
    id: 'quiz-1-1-question-13',
    exercise: 'Unified Study Guide Q13',
    question: 'According to De Morgan&apos;s law, (A ∪ B)′ is equal to:',
    options: ['A′ ∪ B′', 'A′ ∩ B′', 'A − B', '(A ∩ B)′'],
    correctAnswer: 'B',
    explanation: [
      'The complement of a union is the intersection of the individual complements.',
      'Therefore, (A ∪ B)′ = A′ ∩ B′.',
    ],
  },
  {
    id: 'quiz-1-1-question-14',
    exercise: 'Unified Study Guide Q14',
    question: 'Which region should be entered first in a two-set Venn diagram word problem?',
    options: ['Only A', 'Only B', 'The intersection A ∩ B', 'The outside region'],
    correctAnswer: 'C',
    explanation: [
      'Start from the inside out by finding n(A ∩ B).',
      'Subtract this intersection from n(A) and n(B) to obtain the only-A and only-B regions.',
    ],
  },
  {
    id: 'quiz-1-1-question-15',
    exercise: 'Unified Study Guide Q15',
    question: 'How can "Neither A nor B" be expressed using cardinality?',
    options: [
      'n(A) + n(B)',
      'n(A ∩ B)',
      'n(A − B)',
      'n(U) − n(A ∪ B)',
    ],
    correctAnswer: 'D',
    explanation: [
      'The "neither" region is outside A ∪ B.',
      'Thus n((A ∪ B)′) = n(U) − n(A ∪ B).',
    ],
  },
]

export default function SetsQuiz({ onComplete }) {
  const [selectedOptions, setSelectedOptions] = useState({})
  const answeredCount = QUESTIONS.filter((question) => selectedOptions[question.id]).length
  const correctCount = QUESTIONS.filter(
    (question) => selectedOptions[question.id] === question.correctAnswer,
  ).length
  const allAnswered = answeredCount === QUESTIONS.length

  function selectOption(questionId, letter) {
    if (selectedOptions[questionId]) return

    const updatedOptions = { ...selectedOptions, [questionId]: letter }
    if (Object.keys(updatedOptions).length === QUESTIONS.length) {
      const finalCorrectCount = QUESTIONS.filter(
        (question) => updatedOptions[question.id] === question.correctAnswer,
      ).length
      onComplete?.({ score: finalCorrectCount, total: QUESTIONS.length })
    }
    setSelectedOptions(updatedOptions)
  }

  function restartQuiz() {
    setSelectedOptions({})
  }

  return (
    <article className="sets-lesson textbook-quiz">
      <header className="lesson-banner">
        <span className="lesson-track-tag">Track 1: Foundations, Numbers &amp; Algebra</span>
        <h1>Unit 1.1: Sets &amp; Set Operations</h1>
        <p>Quiz 1.1 (Textbook Assessment)</p>
        <span className="lesson-curriculum">
          KALAB Academy · Unified Mathematics Curriculum · Grade 9 Textbook Edition
        </span>
      </header>

      <a className="offline-download" download href={PDF_PATH}>
        View / Download PDF
      </a>

      <div className="lesson-body">
        <aside className="lesson-callout lesson-definition quiz-instructions">
          <h2>Instructions</h2>
          <p>
            Select the single best option (A, B, C, or D) for each question. Check the Answer Key
            &amp; Explanations only after completing all 15 questions.
          </p>
          <p>
            <strong>Source:</strong> Grade 9 Mathematics Student Textbook — Unit 1 Exercises
            (1.1–1.10) &amp; Review Exercise
          </p>
        </aside>

        <div className="quiz-progress" aria-live="polite">
          <span>
            Answered {answeredCount} of {QUESTIONS.length}
          </span>
          <span>Correct: {correctCount}</span>
        </div>
        <progress
          aria-label="Quiz completion"
          className="textbook-quiz-progress"
          max={QUESTIONS.length}
          value={answeredCount}
        />

        <div className="textbook-question-list">
          {QUESTIONS.map((question, index) => {
            const selectedAnswer = selectedOptions[question.id]
            const hasAnswered = selectedAnswer !== undefined

            return (
              <article className="textbook-question-card" key={question.id}>
                <div className="textbook-question-meta">
                  <span className="exercise-badge">{question.exercise}</span>
                  <span>Question {index + 1} of {QUESTIONS.length}</span>
                </div>
                <h2>{question.question}</h2>
                <div aria-label={`Question ${index + 1} answer options`} className="answer-list">
                  {question.options.map((option, optionIndex) => {
                    const letter = LETTERS[optionIndex]
                    const isCorrect = question.correctAnswer === letter
                    const isSelected = selectedAnswer === letter
                    let answerClass = 'answer-option'

                    if (hasAnswered && isCorrect) answerClass += ' answer-correct'
                    else if (isSelected) answerClass += ' answer-incorrect'

                    return (
                      <button
                        aria-pressed={isSelected}
                        className={answerClass}
                        disabled={hasAnswered}
                        key={`${question.id}-${letter}`}
                        onClick={() => selectOption(question.id, letter)}
                        type="button"
                      >
                        <span className="answer-letter">{letter}</span>
                        <span>{option}</span>
                      </button>
                    )
                  })}
                </div>
                {hasAnswered && (
                  <p className="textbook-question-feedback" role="status">
                    {selectedAnswer === question.correctAnswer
                      ? 'Correct.'
                      : `Not quite. The correct answer is ${question.correctAnswer}.`}
                    {!allAnswered && ' Complete the remaining questions to unlock all explanations.'}
                  </p>
                )}
              </article>
            )
          })}
        </div>

        {allAnswered && (
          <section aria-labelledby="textbook-answer-key-heading" className="answer-key-section">
            <div className="quiz-result">
              <p className="eyebrow">Quiz complete</p>
              <h2>
                You scored {correctCount} out of {QUESTIONS.length}
              </h2>
              <button className="primary-button" onClick={restartQuiz} type="button">
                Try again
              </button>
            </div>
            <details className="answer-key">
              <summary id="textbook-answer-key-heading">
                Reveal Answer Key &amp; Step-by-Step Explanations
              </summary>
              <ol>
                {QUESTIONS.map((question) => (
                  <li key={`${question.id}-explanation`}>
                    <strong>
                      {question.exercise}: {question.correctAnswer}
                    </strong>
                    <div className="answer-explanation">
                      {question.explanation.map((step) => (
                        <p key={step}>{step}</p>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </details>
          </section>
        )}
      </div>
    </article>
  )
}
