import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import './App.css'
import { HIGH_SCHOOL_CURRICULUM } from './curriculumData.js/curriculumData.js'
import AuthModal from './components/AuthModal.jsx'
import CourseNavigation from './components/CourseNavigation.jsx'
import SetsElementsLesson from './lessons/SetsElementsLesson.jsx'
import SetOperationsLesson from './lessons/SetOperationsLesson.jsx'
import SetApplicationsLesson from './lessons/SetApplicationsLesson.jsx'
import SetsQuiz from './lessons/SetsQuiz.jsx'
import {
  authenticateLocally,
  getLocalProgress,
  getLocalSession,
  logoutLocally,
  saveLocalProgress,
} from './services/localAuth.js'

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
  'M_T2_1_L1',
  'M_T2_1_L2',
  'M_T2_2_L1',
  'M_T2_2_L2',
  'M_T2_2_L3',
  'M_T2_1_Q1',
  'M_T2_2_Q1',
])

const QUESTION_BANK_LOADERS = {
  Aptitude: () => import('./questionBanks/Aptitude.json'),
  Mathematics: () => import('./questionBanks/Math.json'),
  Physics: () => import('./questionBanks/Physics.json'),
  Chemistry: () => import('./questionBanks/Chemistry.json'),
  Biology: () => import('./questionBanks/Biology.json'),
  English: () => import('./questionBanks/English.json'),
}

const LETTERS = ['A', 'B', 'C', 'D']
const SUBJECT_SLUGS = {
  Mathematics: 'mathematics',
  English: 'english',
  Physics: 'physics',
  Chemistry: 'chemistry',
  Biology: 'biology',
  Economics: 'economics',
  Geography: 'geography',
  History: 'history',
  'Computer Science': 'computer-science',
}
const SUBJECTS_BY_SLUG = Object.fromEntries(
  Object.entries(SUBJECT_SLUGS).map(([subject, slug]) => [slug, subject]),
)
const COURSE_GROUPS = {
  'natural-science': {
    title: 'Natural Science',
    subjects: ['Physics', 'Chemistry', 'Biology'],
  },
  'social-science': {
    title: 'Social Science',
    subjects: ['Economics', 'Geography', 'History'],
  },
}

function getRouteFromPath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const segments = path.split('/').filter(Boolean)

  if (path === '/' || path === '/courses') {
    return { page: { view: 'courses' }, subject: 'Mathematics', mode: 'course' }
  }

  if (segments[0] === 'exams') {
    if (segments.length === 1) {
      return {
        page: { view: 'exam-subjects', group: 'Exams' },
        subject: 'Mathematics',
        mode: 'exams',
      }
    }

    const subject = SUBJECTS_BY_SLUG[segments[1]]
    if (segments.length === 2 && subject) {
      return {
        page: { view: 'curriculum', mode: 'exams', parentGroup: 'Exams' },
        subject,
        mode: 'exams',
      }
    }
  }

  if (segments[0] === 'courses') {
    const group = COURSE_GROUPS[segments[1]]
    if (segments.length === 2 && group) {
      return {
        page: { view: 'subjects', group: group.title },
        subject: 'Mathematics',
        mode: 'course',
      }
    }

    const directSubject = SUBJECTS_BY_SLUG[segments[1]]
    if (
      segments.length === 2 &&
      directSubject &&
      ['Mathematics', 'English', 'Computer Science'].includes(directSubject)
    ) {
      return {
        page: { view: 'curriculum', mode: 'course', parentGroup: null },
        subject: directSubject,
        mode: 'course',
      }
    }

    const groupedSubject = group && SUBJECTS_BY_SLUG[segments[2]]
    if (
      segments.length === 3 &&
      groupedSubject &&
      group.subjects.includes(groupedSubject)
    ) {
      return {
        page: { view: 'curriculum', mode: 'course', parentGroup: group.title },
        subject: groupedSubject,
        mode: 'course',
      }
    }
  }

  return { page: { view: 'courses' }, subject: 'Mathematics', mode: 'course' }
}

function getPathForPage(page, subject, mode) {
  if (page.view === 'courses') return '/'
  if (page.view === 'exam-subjects') return '/exams'
  if (page.view === 'subjects') {
    const groupSlug = Object.keys(COURSE_GROUPS).find(
      (slug) => COURSE_GROUPS[slug].title === page.group,
    )
    return groupSlug ? `/courses/${groupSlug}` : '/'
  }
  if (page.view !== 'curriculum') return '/'

  const subjectSlug = SUBJECT_SLUGS[subject]
  if (!subjectSlug) return '/'
  if (mode === 'exams') return `/exams/${subjectSlug}`
  if (page.parentGroup) {
    const groupSlug = Object.keys(COURSE_GROUPS).find(
      (slug) => COURSE_GROUPS[slug].title === page.parentGroup,
    )
    if (groupSlug) return `/courses/${groupSlug}/${subjectSlug}`
  }
  return `/courses/${subjectSlug}`
}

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

function getInitialLocalAuthState() {
  try {
    const user = getLocalSession()
    return {
      user,
      savedProgress: user ? getLocalProgress(user.id) : [],
      authError: '',
      progressError: '',
    }
  } catch (error) {
    return {
      user: null,
      savedProgress: [],
      authError: error instanceof Error ? error.message : String(error),
      progressError: '',
    }
  }
}

function App() {
  const initialRoute = getRouteFromPath(
    typeof window === 'undefined' ? '/' : window.location.pathname,
  )
  const [activeSubject, setActiveSubject] = useState(initialRoute.subject)
  const [coursePage, setCoursePage] = useState(initialRoute.page)
  const [activeMode, setActiveMode] = useState(initialRoute.mode)
  const [activeTrackId, setActiveTrackId] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [loadedQuestionBanks, setLoadedQuestionBanks] = useState({})
  const [questionBankErrors, setQuestionBankErrors] = useState({})
  const [localAuthState, setLocalAuthState] = useState(getInitialLocalAuthState)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const topicListRef = useRef(null)
  const { user: currentUser, savedProgress, authError: authStorageError, progressError: progressStorageError } = localAuthState

  const tracks = getSubjectTracks(activeSubject)
  const visibleTracks = activeMode === 'exams'
    ? tracks
      .map((track) => ({
        ...track,
        items: track.items.filter((item) => item.type === 'quiz' || item.type === 'test'),
      }))
      .filter((track) => track.items.length > 0)
    : tracks
  const activeTrack = visibleTracks.find((track) => track.id === activeTrackId)
  const progressItemId = selectedItem?.id
  const progressItemTitle = selectedItem?.title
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
  const activeUserId = currentUser?.id

  useEffect(() => {
    function handlePopState() {
      const route = getRouteFromPath(window.location.pathname)
      setActiveSubject(route.subject)
      setCoursePage(route.page)
      setActiveMode(route.mode)
      setActiveTrackId(null)
      setSelectedItem(null)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function saveQuizProgress({ score: completedScore, total }) {
    if (!activeUserId || !progressItemId || !progressItemTitle) return

    try {
      const records = saveLocalProgress(activeUserId, {
        itemId: progressItemId,
        subject: activeSubject,
        track: activeTrack?.title ?? '',
        item: progressItemTitle,
        score: completedScore,
        total,
      })
      setLocalAuthState((state) => ({
        ...state,
        savedProgress: records,
        progressError: '',
      }))
    } catch (error) {
      setLocalAuthState((state) => ({
        ...state,
        progressError: error instanceof Error ? error.message : String(error),
      }))
    }
  }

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

  function chooseSubject(subject, mode, parentGroup) {
    setActiveSubject(subject)
    setActiveMode(mode)
    setActiveTrackId(null)
    setSelectedItem(null)
    const page = { view: 'curriculum', mode, parentGroup }
    setCoursePage(page)
    window.history.pushState({}, '', getPathForPage(page, subject, mode))
  }

  function navigateToPage(page) {
    setCoursePage(page)
    window.history.pushState({}, '', getPathForPage(page, activeSubject, activeMode))
  }

  async function handleAuthenticate(credentials) {
    const user = await authenticateLocally(credentials)
    let progress = []
    let progressError = ''
    try {
      progress = getLocalProgress(user.id)
    } catch (error) {
      progressError = error instanceof Error ? error.message : String(error)
    }
    setLocalAuthState({ user, savedProgress: progress, authError: '', progressError })
  }

  function handleLogout() {
    try {
      logoutLocally()
      setLocalAuthState({
        user: null,
        savedProgress: [],
        authError: '',
        progressError: '',
      })
    } catch (error) {
      setLocalAuthState((state) => ({
        ...state,
        authError: error instanceof Error ? error.message : String(error),
      }))
    }
  }

  function openItem(track, item) {
    setActiveTrackId(track.id)
    setSelectedItem(item)
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setIsComplete(false)
  }

  function navigateTrackItem(direction) {
    if (!activeTrack) return

    const currentIndex = activeTrack.items.findIndex((item) => item.id === selectedItem?.id)
    const nextItem = activeTrack.items[currentIndex + direction]
    if (!nextItem) return

    openItem(activeTrack, nextItem)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function selectTrack(trackId) {
    setActiveTrackId(trackId)
    topicListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function selectAnswer(letter) {
    if (selectedAnswer !== null || !currentQuestion) return

    setSelectedAnswer(letter)
    if (letter === currentQuestion.correctAnswer) setScore((currentScore) => currentScore + 1)
  }

  function advanceQuestion() {
    if (questionIndex === questionBank.length - 1) {
      saveQuizProgress({ score, total: questionBank.length })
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
    if (activeMode === 'exams' && !questionBankLoader) {
      return (
        <p className="empty-message">
          Matric practice questions for {activeSubject} are not available in this offline build yet.
        </p>
      )
    }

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
          {currentUser && !progressStorageError && (
            <p className="progress-saved-note">Your result was saved on this device.</p>
          )}
        </div>
      )
    }

    const explanation = currentQuestion.explanation
    const explanationSteps = Array.isArray(explanation)
      ? explanation
      : typeof explanation === 'string'
        ? explanation.split(/\n+/).map((step) => step.trim()).filter(Boolean)
        : []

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
            <div>
              <p>
                {selectedAnswer === currentQuestion.correctAnswer
                  ? 'Correct!'
                  : `Not quite. The correct answer is ${currentQuestion.correctAnswer}.`}
              </p>
              {explanationSteps.length > 0 && (
                <div className="answer-explanation">
                  {explanationSteps.map((step, index) => (
                    <p key={`question-${currentQuestion.id}-step-${index}`}>{step}</p>
                  ))}
                </div>
              )}
            </div>
            <button className="primary-button" onClick={advanceQuestion} type="button">
              {questionIndex === questionBank.length - 1 ? 'See results' : 'Next question'}
            </button>
          </div>
        )}
      </div>
    )
  }

  function renderCurriculum() {
    if (visibleTracks.length === 0) {
      if (activeMode === 'exams') {
        return (
          <section className="empty-state">
            <p className="eyebrow">{activeSubject} · Matric Preparation</p>
            <h2>Exam practice coming soon</h2>
            <p>
              Matric quizzes and mastery tests for {activeSubject} have not been published yet.
              Available course lessons remain accessible from Courses.
            </p>
          </section>
        )
      }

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
      const selectedItemIndex =
        activeTrack?.items.findIndex((item) => item.id === selectedItem.id) ?? -1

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
            <SetsQuiz onComplete={saveQuizProgress} />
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
          {activeTrack && (
            <nav aria-label="Track lesson navigation" className="track-item-navigation">
              <button
                disabled={selectedItemIndex <= 0}
                onClick={() => navigateTrackItem(-1)}
                type="button"
              >
                ← Previous
              </button>
              <span>
                {activeTrack.title} · {selectedItemIndex + 1} of {activeTrack.items.length}
              </span>
              <button
                disabled={selectedItemIndex < 0 || selectedItemIndex >= activeTrack.items.length - 1}
                onClick={() => navigateTrackItem(1)}
                type="button"
              >
                Next →
              </button>
            </nav>
          )}
        </section>
      )
    }

    return (
      <div className="curriculum-layout">
        <section className="track-list" aria-label={`${activeSubject} curriculum tracks`}>
          <p className="eyebrow">
            {activeMode === 'exams' ? 'Matric preparation tracks' : 'Curriculum tracks'}
          </p>
          {visibleTracks.map((track) => (
            <button
              aria-pressed={activeTrackId === track.id}
              className={`track-button${activeTrackId === track.id ? ' is-selected' : ''}`}
              key={track.id}
              onClick={() => selectTrack(track.id)}
              type="button"
            >
              <span>{track.title}</span>
              <span className="track-count">{track.items.length} items</span>
            </button>
          ))}
        </section>
        <section className="topic-list" aria-live="polite" ref={topicListRef}>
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
            navigateToPage({ view: 'courses' })
            setSelectedItem(null)
          }}
        >
          <span className="brand-mark">K</span>
          <span>Kalab Academy</span>
        </a>
        <div className="header-actions">
          {currentUser ? (
            <div className="user-profile">
              <span aria-hidden="true" className="user-avatar">
                {currentUser.displayName.charAt(0).toUpperCase()}
              </span>
              <span className="user-name" title={currentUser.email}>
                {currentUser.displayName}
              </span>
              <button className="logout-button" onClick={handleLogout} type="button">
                Logout
              </button>
            </div>
          ) : (
            <button
              className="login-button"
              onClick={() => setShowAuthModal(true)}
              type="button"
            >
              Login / Sign Up
            </button>
          )}
        </div>
      </header>

      <main className="main-content" id="home">
        <section className="page-heading">
          <p className="eyebrow">
            {coursePage.view === 'courses' ? 'Learn at your pace' : 'KALAB Academy'}
          </p>
          <h1>
            {coursePage.view === 'courses'
              ? 'Choose your course'
              : coursePage.view === 'curriculum'
                ? activeMode === 'exams' ? `${activeSubject} Matric Preparation` : activeSubject
                : coursePage.group}
          </h1>
          <p>
            {coursePage.view === 'courses'
              ? 'Choose a course to explore its tracks, lessons, and practice.'
              : coursePage.view === 'curriculum' && activeMode === 'exams'
                ? 'Practice with available matric-style quizzes and mastery tests.'
                : 'Explore curriculum tracks, study lessons, and check your understanding.'}
          </p>
          {currentUser && savedProgress.length > 0 && (
            <p className="progress-summary">
              {savedProgress.length} practice {savedProgress.length === 1 ? 'result' : 'results'} saved on this device
            </p>
          )}
          {authStorageError && (
            <p className="auth-storage-alert" role="alert">{authStorageError}</p>
          )}
          {progressStorageError && (
            <p className="auth-storage-alert" role="alert">{progressStorageError}</p>
          )}
        </section>
        <CourseNavigation
          activeSubject={activeSubject}
          onPageChange={navigateToPage}
          onSelectSubject={chooseSubject}
          page={coursePage}
        />
        {coursePage.view === 'curriculum' && renderCurriculum()}
      </main>
      <footer className="site-footer">Kalab Academy · Learn, practice, and progress</footer>
      {showAuthModal && (
        <AuthModal
          onAuthenticate={handleAuthenticate}
          onClose={() => setShowAuthModal(false)}
        />
      )}
    </div>
  )
}

export default App