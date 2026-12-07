const COURSES = [
  {
    id: 'mathematics',
    title: 'Mathematics',
    description: 'Explore mathematics tracks, lessons, and practice.',
    subject: 'Mathematics',
  },
  {
    id: 'english',
    title: 'English',
    description: 'Build language skills through English course tracks.',
    subject: 'English',
  },
  {
    id: 'natural-science',
    title: 'Natural Science',
    description: 'Choose Physics, Chemistry, or Biology.',
    subjects: ['Physics', 'Chemistry', 'Biology'],
  },
  {
    id: 'social-science',
    title: 'Social Science',
    description: 'Choose Economics, Geography, or History.',
    subjects: ['Economics', 'Geography', 'History'],
  },
  {
    id: 'computer-science',
    title: 'Computer Science',
    description: 'Explore Computer Science modules and tracks.',
    subject: 'Computer Science',
  },
  {
    id: 'exams',
    title: 'Exams',
    description: 'Prepare for matric exams across all subjects.',
    subjects: [
      'Mathematics',
      'English',
      'Physics',
      'Chemistry',
      'Biology',
      'Economics',
      'Geography',
      'History',
      'Computer Science',
    ],
  },
]

function getCourseGroup(courseId) {
  if (courseId === 'natural-science') return 'Natural Science'
  if (courseId === 'social-science') return 'Social Science'
  return 'Exams'
}

export default function CourseNavigation({
  page,
  activeSubject,
  onPageChange,
  onSelectSubject,
}) {
  if (page.view === 'curriculum') {
    return (
      <nav aria-label="Course breadcrumb" className="course-breadcrumb">
        <button onClick={() => onPageChange({ view: 'courses' })} type="button">
          ← Back to Courses
        </button>
        {page.parentGroup && (
          <>
            <span aria-hidden="true">/</span>
            <button
              onClick={() =>
                onPageChange({
                  view: page.parentGroup === 'Exams' ? 'exam-subjects' : 'subjects',
                  group: page.parentGroup,
                })
              }
              type="button"
            >
              {page.parentGroup}
            </button>
            <span aria-hidden="true">/</span>
            <span aria-current="page">
              {page.mode === 'exams' ? `${activeSubject} Matric Preparation` : activeSubject}
            </span>
          </>
        )}
        {!page.parentGroup && (
          <>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{activeSubject}</span>
          </>
        )}
      </nav>
    )
  }

  if (page.view === 'courses') {
    return (
      <section aria-label="Main courses" className="course-screen">
        <div className="course-card-grid">
          {COURSES.map((course, index) => (
            <button
              className="course-card"
              key={course.id}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' })

                if (course.subjects) {
                  onPageChange({
                    view: course.id === 'exams' ? 'exam-subjects' : 'subjects',
                    group: getCourseGroup(course.id),
                  })
                  return
                }

                onSelectSubject(course.subject, 'course', null)
              }}
              type="button"
            >
              <span aria-hidden="true" className="course-card-number">
                {index + 1}
              </span>
              <span className="course-card-copy">
                <span className="course-card-title">{course.title}</span>
                <span className="course-card-description">{course.description}</span>
              </span>
              <span aria-hidden="true" className="course-card-arrow">→</span>
            </button>
          ))}
        </div>
      </section>
    )
  }

  const isExamSelection = page.view === 'exam-subjects'
  const subjects = isExamSelection
    ? COURSES.find((course) => course.id === 'exams').subjects
    : COURSES.find((course) => getCourseGroup(course.id) === page.group)?.subjects ?? []

  return (
    <section aria-label={`${page.group} subjects`} className="course-screen">
      <nav aria-label="Course breadcrumb" className="course-breadcrumb">
        <button onClick={() => onPageChange({ view: 'courses' })} type="button">
          ← Back to Courses
        </button>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{page.group}</span>
      </nav>
      <div className="subject-card-grid">
        {subjects.map((subject) => (
          <button
            className="subject-card"
            key={subject}
            onClick={() =>
              onSelectSubject(subject, isExamSelection ? 'exams' : 'course', page.group)
            }
            type="button"
          >
            <span className="subject-card-label">
              {isExamSelection ? 'Matric Preparation' : page.group}
            </span>
            <span className="subject-card-title">{subject}</span>
            <span aria-hidden="true" className="course-card-arrow">→</span>
          </button>
        ))}
      </div>
    </section>
  )
}
