import { lazy, Suspense, useEffect, useState } from 'react'
import './App.css'
import { HIGH_SCHOOL_CURRICULUM } from './curriculumData.js/curriculumData.js'
import SetsElementsLesson from './lessons/SetsElementsLesson.jsx'
import SetOperationsLesson from './lessons/SetOperationsLesson.jsx'
import SetApplicationsLesson from './lessons/SetApplicationsLesson.jsx'
import SetsQuiz from './lessons/SetsQuiz.jsx'

const Track1PdfRoute = lazy(() => import('./lessons/Track1PdfRoute.jsx'))
const TRACK1_PDF_IDS = new Set([
  'M_T1_2_L1',
  'M_T1_2_L2',
  'M_T1_2_L3',
  'M_T1_2_Q1',
  'M_T1_3_L1',
  'M_T1_3_L2',
  'M_T1_3_L3',
  'M_T1_3_L4',
  'M_T1_3_Q1',
  'M_T1_4_L1',
  'M_T1_4_L2',
  'M_T1_4_L3',
  'M_T1_4_Q1',
  'M_T1_TEST',
])

const QUESTION_BANK_LOADERS = {
  Aptitude: () => import('./questionBanks/Aptitude.json'),
  Mathematics: () => import('./questionBanks/Math.json'),
  Physics: () => import('./questionBanks/Physics.json'),
  Chemistry: () => import('./questionBanks/Chemistry.json'),
  Biology: () => import('./questionBanks/Biology.json'),
  English: () => import('./questionBanks/English.json'),
}

const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Computer Science',
  'Economics',
  'Geography',
  'History',
]
const LETTERS = ['A', 'B', 'C', 'D']

function getSubjectTracks(subject) {
  const curriculum = HIGH_SCHOOL_CURRICULUM[subject]
  if (!curriculum) return []

  if (curriculum.tracks) {
    const tracks = Array.isArray(curriculum.tracks)
      ? curriculum.tracks
      : Object.entries(curriculum.tracks).map(([id, track]) => ({ id, ...track }))

    return tracks.map((track, index) => ({
      id: track.id ?? `track-${index + 1}`,
      title: track.title ?? track.name ?? `Track ${index + 1}`,
      items: track.items ?? track.lessons ?? [],
    }))
  }

  const items = Array.isArray(curriculum.lessons) ? curriculum.lessons : []
  const groupedTracks = new Map()

  items.forEach((item) => {
    const trackNumber = item.id?.match(/_T(\d+)_/i)?.[1] ?? '1'
    const trackId = `track-${trackNumber}`

    if (!groupedTracks.has(trackId)) {
      groupedTracks.set(trackId, { id: trackId, title: `Track ${trackNumber}`, items: [] })
    }

    groupedTracks.get(trackId).items.push(item)
  })

  return Array.from(groupedTracks.values()).map((track) => {
    const masteryTest = track.items.find((item) => item.type === 'test')
    const title = masteryTest?.title?.match(/Mastery Test:\s*(.+)$/i)?.[1]

    return { ...track, title: title ? `Track ${track.id.slice(6)}: ${title}` : track.title }
  })
}

function getQuestionBank(questions) {
  if (!Array.isArray(questions)) return []

  return questions.filter(
    (question) =>
      Array.isArray(question.options) &&
      LETTERS.indexOf(question.correctAnswer) >= 0 &&
      LETTERS.indexOf(question.correctAnswer) < question.options.length,
  )
}

function App() {
  const [activeSubject, setActiveSubject] = useState(SUBJECTS[0])
  const [activeTrackId, setActiveTrackId] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [loadedQuestionBanks, setLoadedQuestionBanks] = useState({})
  const [questionBankErrors, setQuestionBankErrors] = useState({})

  const tracks = getSubjectTracks(activeSubject)
  const activeTrack = tracks.find((track) => track.id === activeTrackId)
  const isGenericChallenge = selectedItem &&
    (selectedItem.type === 'quiz' || selectedItem.type === 'test') &&
    selectedItem.id !== 'M_T1_1_Q1' &&
    !TRACK1_PDF_IDS.has(selectedItem.id)
  const questionBankSubject = isGenericChallenge ? activeSubject : null
  const questionBankLoader = questionBankSubject ? QUESTION_BANK_LOADERS[questionBankSubject] : null
  const loadedQuestionBank = questionBankSubject ? loadedQuestionBanks[questionBankSubject] : undefined
  const questionBankError = questionBankSubject ? questionBankErrors[questionBankSubject] : null
  const questionBank = getQuestionBank(loadedQuestionBank)
  const questionBankLoading = Boolean(
    questionBankLoader && loadedQuestionBank === undefined && !questionBankError,
  )
  const currentQuestion = questionBank[questionIndex]

  useEffect(() => {
    if (!questionBankSubject || !questionBankLoader || loadedQuestionBank !== undefined || questionBankError) {
      return
    }

    let isCurrent = true
    questionBankLoader().then(
      (module) => {
        if (isCurrent) {
          setLoadedQuestionBanks((current) => ({
            ...current,
            [questionBankSubject]: module.default,
          }))
        }
      },
      (error) => {
        if (isCurrent) {
          setQuestionBankErrors((current) => ({
            ...current,
            [questionBankSubject]: error,
          }))
        }
      },
    )

    return () => {
      isCurrent = false
    }
  }, [questionBankSubject, questionBankLoader, loadedQuestionBank, questionBankError])

  function chooseSubject(subject) {
    setActiveSubject(subject)
    setActiveTrackId(null)
    setSelectedItem(null)
  }

  function openItem(track, item) {
    setActiveTrackId(track.id)
    setSelectedItem(item)
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setIsComplete(false)
  }

  function selectAnswer(letter) {
    if (selectedAnswer !== null || !currentQuestion) return

    setSelectedAnswer(letter)
    if (letter === currentQuestion.correctAnswer) setScore((currentScore) => currentScore + 1)
  }

  function advanceQuestion() {
    if (questionIndex === questionBank.length - 1) {
      setIsComplete(true)
      return
    }

    setQuestionIndex((index) => index + 1)
    setSelectedAnswer(null)
  }

  function restartQuiz() {
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setIsComplete(false)
  }

  function renderQuiz() {
    if (questionBankError) {
      const errorMessage = questionBankError instanceof Error
        ? questionBankError.message
        : String(questionBankError)
      return (
        <p className="empty-message" role="alert">
          Could not load practice questions for {activeSubject}: {errorMessage}
        </p>
      )
    }

    if (questionBankLoading) {
      return <p className="empty-message" role="status">Loading practice questions...</p>
    }

    if (questionBank.length === 0) {
      return (
        <p className="empty-message">
          There are no practice questions available for {activeSubject} yet.
        </p>
      )
    }

    if (isComplete) {
      return (
        <div className="quiz-result">
          <p className="eyebrow">Challenge complete</p>
          <h2>
            You scored {score} out of {questionBank.length}
          </h2>
          <button className="primary-button" onClick={restartQuiz} type="button">
            Try again
          </button>
        </div>
      )
    }

    return (
      <div className="quiz-content">
        <div className="quiz-progress">
          <span>
            Question {questionIndex + 1} of {questionBank.length}
          </span>
          <span>Score: {score}</span>
        </div>
        <p className="question-text">{currentQuestion.questionText}</p>
        <div className="answer-list">
          {currentQuestion.options.slice(0, LETTERS.length).map((option, index) => {
            const letter = LETTERS[index]
            const isCorrect = currentQuestion.correctAnswer === letter
            const isSelected = selectedAnswer === letter
            let answerClass = 'answer-option'

            if (selectedAnswer !== null && isCorrect) answerClass += ' answer-correct'
            else if (isSelected) answerClass += ' answer-incorrect'

            return (
              <button
                className={answerClass}
                disabled={selectedAnswer !== null}
                key={`${currentQuestion.id}-${letter}`}
                onClick={() => selectAnswer(letter)}
                type="button"
              >
                <span className="answer-letter">{letter}</span>
                <span>{option}</span>
              </button>
            )
          })}
        </div>
        {selectedAnswer !== null && (
          <div className="quiz-feedback" role="status">
            <p>
              {selectedAnswer === currentQuestion.correctAnswer
                ? 'Correct!'
                : `Not quite. The correct answer is ${currentQuestion.correctAnswer}.`}
            </p>
            <button className="primary-button" onClick={advanceQuestion} type="button">
              {questionIndex === questionBank.length - 1 ? 'See results' : 'Next question'}
            </button>
          </div>
        )}
      </div>
    )
  }

  function renderCurriculum() {
    if (tracks.length === 0) {
      return (
        <section className="empty-state">
          <p className="eyebrow">{activeSubject}</p>
          <h2>Curriculum coming soon</h2>
          <p>
            There are no curriculum tracks published for {activeSubject} yet. Choose another
            subject to continue.
          </p>
        </section>
      )
    }

    if (selectedItem) {
      const isChallenge = selectedItem.type === 'quiz' || selectedItem.type === 'test'

      return (
        <section className="detail-view">
          <button
            className="back-button"
            onClick={() => setSelectedItem(null)}
            type="button"
          >
            ← Back to {activeTrack?.title ?? 'tracks'}
          </button>
          {selectedItem.id === 'M_T1_1_L1' ? (
            <SetsElementsLesson />
          ) : selectedItem.id === 'M_T1_1_L2' ? (
            <SetOperationsLesson />
          ) : selectedItem.id === 'M_T1_1_L3' ? (
            <SetApplicationsLesson />
          ) : selectedItem.id === 'M_T1_1_Q1' ? (
            <SetsQuiz />
          ) : TRACK1_PDF_IDS.has(selectedItem.id) ? (
            <Suspense fallback={<p className="empty-message" role="status">Loading lesson content…</p>}>
              <Track1PdfRoute item={selectedItem} />
            </Suspense>
          ) : (
            <>
              <p className="eyebrow">
                {activeSubject} / {activeTrack?.title}
              </p>
              <h2>{selectedItem.title}</h2>
              {isChallenge ? (
                <>
                  <p className="content-note">
                    Practice questions are from the available {activeSubject} entrance-exam
                    question bank.
                  </p>
                  {renderQuiz()}
                </>
              ) : (
                <p className="empty-message">
                  Lesson content for this topic has not been added yet.
                </p>
              )}
            </>
          )}
        </section>
      )
    }

    return (
      <div className="curriculum-layout">
        <section className="track-list" aria-label={`${activeSubject} curriculum tracks`}>
          <p className="eyebrow">Curriculum tracks</p>
          {tracks.map((track) => (
            <button
              aria-pressed={activeTrackId === track.id}
              className={`track-button${activeTrackId === track.id ? ' is-selected' : ''}`}
              key={track.id}
              onClick={() => setActiveTrackId(track.id)}
              type="button"
            >
              <span>{track.title}</span>
              <span className="track-count">{track.items.length} items</span>
            </button>
          ))}
        </section>
        <section className="topic-list" aria-live="polite">
          {activeTrack ? (
            <>
              <p className="eyebrow">{activeSubject}</p>
              <h2>{activeTrack.title}</h2>
              <div className="topic-grid">
                {activeTrack.items.map((item) => (
                  <button
                    className="topic-card"
                    key={item.id}
                    onClick={() => openItem(activeTrack, item)}
                    type="button"
                  >
                    <span className={`item-type item-type-${item.type}`}>{item.type}</span>
                    <span className="topic-title">{item.title}</span>
                    <span className="topic-action">Open →</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state compact">
              <h2>Select a track</h2>
              <p>Choose a curriculum track to see its lessons, quizzes, and mastery test.</p>
            </div>
          )}
        </section>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a
          aria-label="Kalab Academy home"
          className="brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            chooseSubject(SUBJECTS[0])
          }}
        >
          <span className="brand-mark">K</span>
          <span>Kalab Academy</span>
        </a>
        <nav aria-label="Main navigation" className="subject-nav">
          {SUBJECTS.map((subject) => (
            <button
              aria-current={activeSubject === subject ? 'page' : undefined}
              className={`nav-button${activeSubject === subject ? ' is-active' : ''}`}
              key={subject}
              onClick={() => chooseSubject(subject)}
              type="button"
            >
              {subject}
            </button>
          ))}
        </nav>
      </header>

      <main className="main-content" id="home">
        <section className="page-heading">
          <p className="eyebrow">Learn at your pace</p>
          <h1>{activeSubject}</h1>
          <p>Explore curriculum tracks, study lessons, and check your understanding.</p>
        </section>
        {renderCurriculum()}
      </main>
      <footer className="site-footer">Kalab Academy · Learn, practice, and progress</footer>
    </div>
  )
}

export default App