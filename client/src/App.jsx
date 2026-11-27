import { useState } from 'react'
import './App.css'
import { HIGH_SCHOOL_CURRICULUM } from './curriculumData.js/curriculumData.js'
import papersData from './papersData.json/papersData.json'
import questionData from './questions.json'

const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Computer Science',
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

function getQuestionBank(subject) {
  const questionSubject = subject === 'Mathematics' ? 'Math' : subject
  const questions = questionData[questionSubject]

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
  const [activeSection, setActiveSection] = useState('curriculum')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  const tracks = getSubjectTracks(activeSubject)
  const activeTrack = tracks.find((track) => track.id === activeTrackId)
  const questionBank = getQuestionBank(activeSubject)
  const currentQuestion = questionBank[questionIndex]

  function chooseSubject(subject) {
    setActiveSection('curriculum')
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

  function startExams() {
    setActiveSection('exams')
    setActiveTrackId(null)
    setSelectedItem(null)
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
            subject or open Matric Exams to browse available past papers.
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
          <p className="eyebrow">
            {activeSubject} / {activeTrack?.title}
          </p>
          <h2>{selectedItem.title}</h2>
          {isChallenge ? (
            <>
              <p className="content-note">
                Practice questions are from the available {activeSubject} entrance-exam question
                bank.
              </p>
              {renderQuiz()}
            </>
          ) : (
            <p className="empty-message">
              Lesson content for this topic has not been added yet.
            </p>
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

  function renderExams() {
    const examSubjects = Object.entries(papersData)

    return (
      <section className="exams-view">
        <p className="eyebrow">Practice and prepare</p>
        <h2>Matric Exams</h2>
        <p className="content-note">Open a past paper to practice with a full exam.</p>
        <div className="exam-grid">
          {examSubjects.map(([subject, papers]) => (
            <section className="exam-subject" key={subject}>
              <h3>{subject === 'Math' ? 'Mathematics' : subject}</h3>
              <ul>
                {papers.map((paper) => (
                  <li key={`${subject}-${paper.year}`}>
                    <a
                      href={`/${paper.path.split('/').map(encodeURIComponent).join('/')}`}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {paper.year}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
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
              aria-current={
                activeSection === 'curriculum' && activeSubject === subject ? 'page' : undefined
              }
              className={`nav-button${activeSection === 'curriculum' && activeSubject === subject ? ' is-active' : ''}`}
              key={subject}
              onClick={() => chooseSubject(subject)}
              type="button"
            >
              {subject}
            </button>
          ))}
          <button
            aria-current={activeSection === 'exams' ? 'page' : undefined}
            className={`nav-button exams-nav-button${activeSection === 'exams' ? ' is-active' : ''}`}
            onClick={startExams}
            type="button"
          >
            Matric Exams
          </button>
        </nav>
      </header>

      <main className="main-content" id="home">
        <section className="page-heading">
          <p className="eyebrow">Learn at your pace</p>
          <h1>{activeSection === 'exams' ? 'Prepare for your matric exams' : activeSubject}</h1>
          <p>
            {activeSection === 'exams'
              ? 'Browse past papers by subject and year.'
              : 'Explore curriculum tracks, study lessons, and check your understanding.'}
          </p>
        </section>
        {activeSection === 'exams' ? renderExams() : renderCurriculum()}
      </main>
      <footer className="site-footer">Kalab Academy · Learn, practice, and progress</footer>
    </div>
  )
}

export default App