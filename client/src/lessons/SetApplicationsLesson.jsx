const PDF_PATH = '/pdfs/Track1_Unit1_1_Lesson3_Upgraded.pdf'

function CardinalityDiagram({ disjoint = false }) {
  const firstSet = disjoint ? { cx: 90, cy: 100, r: 39 } : { cx: 117, cy: 100, r: 47 }
  const secondSet = disjoint ? { cx: 190, cy: 100, r: 39 } : { cx: 163, cy: 100, r: 47 }
  const diagramId = disjoint ? 'disjoint-cardinality' : 'overlap-cardinality'
  const caption = disjoint
    ? 'Figure 1.18: Disjoint Sets (A ∩ B = ∅)'
    : 'Figure 1.17: Overlapping Sets (A ∩ B ≠ ∅)'

  return (
    <figure className="set-operation-card">
      <svg
        aria-labelledby={`${diagramId}-title ${diagramId}-description`}
        className="operation-diagram"
        role="img"
        viewBox="0 0 280 180"
      >
        <title id={`${diagramId}-title`}>{caption}</title>
        <desc id={`${diagramId}-description`}>
          Universal set U contains sets A and B. {disjoint ? 'The sets do not overlap.' : 'The sets overlap.'}
        </desc>
        <rect className="universal-set" height="140" rx="8" width="250" x="15" y="20" />
        <text className="diagram-label" x="26" y="42">
          U
        </text>
        <circle className="cardinality-set-circle" cx={firstSet.cx} cy={firstSet.cy} r={firstSet.r} />
        <circle className="cardinality-set-circle" cx={secondSet.cx} cy={secondSet.cy} r={secondSet.r} />
        <text className="diagram-label" x={firstSet.cx - 4} y={firstSet.cy - firstSet.r - 5}>
          A
        </text>
        <text className="diagram-label" x={secondSet.cx - 4} y={secondSet.cy - secondSet.r - 5}>
          B
        </text>
        {disjoint ? (
          <>
            <text className="element-label" textAnchor="middle" x={firstSet.cx} y="104">
              n(A)
            </text>
            <text className="element-label" textAnchor="middle" x={secondSet.cx} y="104">
              n(B)
            </text>
          </>
        ) : (
          <>
            <text className="element-label" textAnchor="middle" x="87" y="104">
              Only A
            </text>
            <text className="element-label" textAnchor="middle" x="140" y="104">
              A ∩ B
            </text>
            <text className="element-label" textAnchor="middle" x="193" y="104">
              Only B
            </text>
          </>
        )}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function WorkedExample({ title, children }) {
  return (
    <article className="lesson-callout lesson-example">
      <h3>{title}</h3>
      {children}
    </article>
  )
}

export default function SetApplicationsLesson() {
  return (
    <article className="sets-lesson">
      <header className="lesson-banner">
        <span className="lesson-track-tag">Track 1: Foundations, Numbers &amp; Algebra</span>
        <h1>Unit 1.1: Sets &amp; Set Operations</h1>
        <p>Lesson 3: Real-Life Applications of Sets</p>
        <span className="lesson-curriculum">
          KALAB Academy · Unified Mathematics Curriculum
        </span>
      </header>

      <a className="offline-download" download href={PDF_PATH}>
        Download Offline PDF (For Low/Unstable Internet)
      </a>

      <div className="lesson-body">
        <section aria-labelledby="union-cardinality-heading" className="lesson-part">
          <p className="lesson-part-label">Part 1</p>
          <h2 id="union-cardinality-heading">Number of Elements in the Union of Two Sets</h2>

          <aside className="lesson-callout lesson-definition">
            <h3>Cardinality Formulas · Figures 1.17 &amp; 1.18</h3>
            <p>For any two finite subsets A and B of a universal set U:</p>
            <ul>
              <li>
                <strong>General Formula (Overlapping Sets, A ∩ B ≠ ∅):</strong>{' '}
                <span className="math-expression">
                  n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
                </span>
              </li>
              <li>
                We subtract <span className="math-expression">n(A ∩ B)</span> because elements
                in the overlap are counted twice—once in <span className="math-expression">n(A)</span>{' '}
                and once in <span className="math-expression">n(B)</span>.
              </li>
              <li>
                <strong>Special Case (Disjoint Sets, A ∩ B = ∅):</strong>{' '}
                <span className="math-expression">n(A ∪ B) = n(A) + n(B)</span> (since{' '}
                <span className="math-expression">n(A ∩ B) = 0</span>).
              </li>
            </ul>
          </aside>

          <div className="cardinality-diagrams">
            <CardinalityDiagram />
            <CardinalityDiagram disjoint />
          </div>

          <h3 className="lesson-subheading">2. Textbook Worked Example</h3>
          <WorkedExample title="Worked Example · Finding the Intersection Count">
            <p>
              <strong>Problem:</strong> Let A and B be two finite sets such that{' '}
              <span className="math-expression">n(A) = 20</span>,{' '}
              <span className="math-expression">n(B) = 28</span>, and{' '}
              <span className="math-expression">n(A ∪ B) = 36</span>. Find{' '}
              <span className="math-expression">n(A ∩ B)</span>.
            </p>
            <p>
              <strong>Solution:</strong>
            </p>
            <p>
              Using the formula{' '}
              <span className="math-expression">
                n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
              </span>
              , substitute the given values:
            </p>
            <ol>
              <li>
                <span className="math-expression">36 = 20 + 28 − n(A ∩ B)</span>
              </li>
              <li>
                <span className="math-expression">36 = 48 − n(A ∩ B)</span>
              </li>
              <li>
                <span className="math-expression">n(A ∩ B) = 48 − 36 ⇒ n(A ∩ B) = 12</span>
              </li>
            </ol>
          </WorkedExample>
        </section>

        <section aria-labelledby="survey-problems-heading" className="lesson-part">
          <p className="lesson-part-label">Part 2</p>
          <h2 id="survey-problems-heading">Solving Real-Life Survey &amp; Word Problems</h2>

          <div className="survey-table-wrap">
            <table className="survey-table">
              <thead>
                <tr>
                  <th scope="col">Survey / Word-Problem Phrase</th>
                  <th scope="col">Set Operation</th>
                  <th scope="col">Cardinality Formula</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">&quot;Both A and B&quot;</th>
                  <td>Intersection (A ∩ B)</td>
                  <td>
                    <span className="math-expression">
                      n(A ∩ B) = n(A) + n(B) − n(A ∪ B)
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">&quot;Either A or B&quot; (at least one)</th>
                  <td>Union (A ∪ B)</td>
                  <td>
                    <span className="math-expression">
                      n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">&quot;Only A&quot; (A but not B)</th>
                  <td>Difference (A − B)</td>
                  <td>
                    <span className="math-expression">
                      n(A − B) = n(A) − n(A ∩ B)
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">&quot;Only B&quot; (B but not A)</th>
                  <td>Difference (B − A)</td>
                  <td>
                    <span className="math-expression">
                      n(B − A) = n(B) − n(A ∩ B)
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">&quot;Neither A nor B&quot;</th>
                  <td>Complement of Union ((A ∪ B)′)</td>
                  <td>
                    <span className="math-expression">
                      n((A ∪ B)′) = n(U) − n(A ∪ B)
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <aside className="lesson-callout lesson-definition">
            <h3>3-Step Word Problem Strategy</h3>
            <ol>
              <li>
                <strong>Define U:</strong> Identify the total group surveyed (e.g., total students
                in a school).
              </li>
              <li>
                <strong>Assign Sets:</strong> Let A represent the first category and B represent
                the second category.
              </li>
              <li>
                <strong>Fill Venn Diagram from Inside Out:</strong> Always enter the intersection{' '}
                <span className="math-expression">n(A ∩ B)</span> first, then subtract it from{' '}
                <span className="math-expression">n(A)</span> and{' '}
                <span className="math-expression">n(B)</span> to find the &quot;Only A&quot; and
                &quot;Only B&quot; regions.
              </li>
            </ol>
          </aside>
        </section>

        <section aria-labelledby="lesson-three-practice-heading" className="lesson-part practice-check">
          <p className="lesson-part-label">Practice Check</p>
          <h2 id="lesson-three-practice-heading">Practice Check</h2>
          <aside className="lesson-callout lesson-note">
            <p>
              This PDF contains a worked example but does not include separate practice questions
              or an answer key.
            </p>
          </aside>
        </section>
      </div>
    </article>
  )
}
