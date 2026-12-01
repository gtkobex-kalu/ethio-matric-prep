const PDF_PATH = '/pdfs/Track1_Unit1_1_Lesson2_Upgraded.pdf'

function SetVennDiagram({ kind, caption }) {
  const clipId = `clip-${kind}-b`
  const maskId = `mask-${kind}-b`
  const isSubset = kind === 'subset'
  const isDisjoint = kind === 'disjoint'
  const circleA = isSubset ? { cx: 145, cy: 100, r: 29 } : { cx: isDisjoint ? 95 : 125, cy: 95, r: 45 }
  const circleB = isSubset ? { cx: 155, cy: 100, r: 62 } : { cx: isDisjoint ? 190 : 175, cy: 95, r: 45 }

  return (
    <figure className="set-operation-card">
      <svg
        aria-labelledby={`title-${kind} desc-${kind}`}
        className="operation-diagram"
        role="img"
        viewBox="0 0 280 180"
      >
        <title id={`title-${kind}`}>{caption}</title>
        <desc id={`desc-${kind}`}>
          A Venn diagram inside universal set U illustrating {caption}.
        </desc>
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <circle cx={circleB.cx} cy={circleB.cy} r={circleB.r} />
          </clipPath>
          <mask id={maskId} maskContentUnits="userSpaceOnUse" maskUnits="userSpaceOnUse">
            <rect fill="white" height="180" width="280" />
            <circle cx={circleB.cx} cy={circleB.cy} fill="black" r={circleB.r} />
          </mask>
        </defs>
        <rect className="universal-set" height="140" rx="8" width="250" x="15" y="20" />
        <text className="diagram-label" x="26" y="42">
          U
        </text>

        {kind === 'subset' && (
          <>
            <circle cx={circleB.cx} cy={circleB.cy} fill="#dbeafe" r={circleB.r} />
            <circle cx={circleA.cx} cy={circleA.cy} fill="#93c5fd" r={circleA.r} />
          </>
        )}
        {kind === 'union' && (
          <>
            <circle cx={circleA.cx} cy={circleA.cy} fill="#93c5fd" r={circleA.r} />
            <circle cx={circleB.cx} cy={circleB.cy} fill="#93c5fd" r={circleB.r} />
          </>
        )}
        {kind === 'intersection' && (
          <circle
            clipPath={`url(#${clipId})`}
            cx={circleA.cx}
            cy={circleA.cy}
            fill="#60a5fa"
            r={circleA.r}
          />
        )}
        {kind === 'complement' && (
          <>
            <rect fill="#bfdbfe" height="140" width="250" x="15" y="20" />
            <circle cx={circleA.cx} cy={circleA.cy} fill="#fff" r={circleA.r} />
          </>
        )}
        {kind === 'difference' && (
          <circle
            cx={circleA.cx}
            cy={circleA.cy}
            fill="#93c5fd"
            mask={`url(#${maskId})`}
            r={circleA.r}
          />
        )}
        {kind === 'symmetric-difference' && (
          <>
            <circle cx={circleA.cx} cy={circleA.cy} fill="#93c5fd" r={circleA.r} />
            <circle cx={circleB.cx} cy={circleB.cy} fill="#93c5fd" r={circleB.r} />
            <circle
              clipPath={`url(#${clipId})`}
              cx={circleA.cx}
              cy={circleA.cy}
              fill="#fff"
              r={circleA.r}
            />
          </>
        )}
        <circle
          className="operation-set-circle"
          cx={circleA.cx}
          cy={circleA.cy}
          r={circleA.r}
        />
        {kind !== 'complement' && (
          <circle
            className="operation-set-circle"
            cx={circleB.cx}
            cy={circleB.cy}
            r={circleB.r}
          />
        )}
        <text className="diagram-label" x={circleA.cx - 4} y={circleA.cy - circleA.r - 5}>
          A
        </text>
        {kind !== 'complement' && (
          <text className="diagram-label" x={circleB.cx - 4} y={circleB.cy - circleB.r - 5}>
            B
          </text>
        )}
        {kind === 'complement' && (
          <text className="diagram-label" x="215" y="65">
            A′
          </text>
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

function SetExpression({ children }) {
  return <span className="math-expression">{children}</span>
}

export default function SetOperationsLesson() {
  return (
    <article className="sets-lesson">
      <header className="lesson-banner">
        <span className="lesson-track-tag">Track 1: Foundations, Numbers &amp; Algebra</span>
        <h1>Unit 1.1: Sets &amp; Set Operations</h1>
        <p>Lesson 2: The Notion of Sets and Operations on Sets</p>
        <span className="lesson-curriculum">
          KALAB Academy · Unified Mathematics Curriculum
        </span>
      </header>

      <a className="offline-download" download href={PDF_PATH}>
        Download Offline PDF (For Low/Unstable Internet)
      </a>

      <div className="lesson-body">
        <section aria-labelledby="notion-of-sets-heading" className="lesson-part">
          <p className="lesson-part-label">Part 1</p>
          <h2 id="notion-of-sets-heading">The Notion of Sets</h2>

          <h3 className="lesson-subheading">1. Empty, Finite, and Infinite Sets</h3>
          <aside className="lesson-callout lesson-definition">
            <ul>
              <li>
                <strong>Empty Set (Void or Null Set):</strong> Contains no elements, denoted by{' '}
                <SetExpression>{'{ }'}</SetExpression> or <SetExpression>∅</SetExpression>.
              </li>
              <li>
                <strong>Finite Set:</strong> Consists of a definite (limited) number of elements.
                The number of elements in set A is denoted by <SetExpression>n(A)</SetExpression>.
              </li>
              <li>
                <strong>Infinite Set:</strong> A set that is not finite (endless elements), such
                as <SetExpression>𝕎 = {'{0, 1, 2, 3, ...}'}</SetExpression>.
              </li>
            </ul>
          </aside>
          <WorkedExample title="Examples · Empty and Finite Sets">
            <p>
              <SetExpression>{'{ x | 1 < x < 2, x ∈ ℕ } = ∅'}</SetExpression>
            </p>
            <p>
              If <SetExpression>A = {'{1, 2, ..., 10}'}</SetExpression>, then{' '}
              <SetExpression>n(A) = 10</SetExpression>.
            </p>
          </WorkedExample>

          <h3 className="lesson-subheading">2. Equal Sets, Equivalent Sets &amp; Universal Set</h3>
          <aside className="lesson-callout lesson-definition">
            <ul>
              <li>
                <strong>Equal Sets (A = B):</strong> Two sets with the exact same elements.
              </li>
              <li>
                <strong>Equivalent Sets (A ↔ B or A ~ B):</strong> Two sets with a one-to-one
                correspondence. Finite sets are equivalent iff <SetExpression>n(A) = n(B)</SetExpression>.
              </li>
              <li>
                <strong>Universal Set (U):</strong> A set containing all elements of all related
                sets under discussion without repetition.
              </li>
            </ul>
          </aside>
          <WorkedExample title="Examples · Equal and Equivalent Sets">
            <p>
              Equal sets: <SetExpression>{'{1, 2, 3, 4} = {4, 3, 2, 1}'}</SetExpression>.
            </p>
            <p>
              Equivalent sets: <SetExpression>{'{1, 2, 3, 4} ~ {Red, Blue, Green, Black}'}</SetExpression>.
            </p>
          </WorkedExample>

          <h3 className="lesson-subheading">3. Subsets (⊆) and Proper Subsets (⊂)</h3>
          <aside className="lesson-callout lesson-definition">
            <ul>
              <li>
                <strong>Subset (A ⊆ B):</strong> Every element of A is also an element of B (if
                not, A ⊈ B). Every set is a subset of itself (A ⊆ A), and the empty set is a
                subset of every set (∅ ⊆ A).
              </li>
              <li>
                A finite set with n elements has <SetExpression>2ⁿ</SetExpression> total subsets.
              </li>
              <li>
                <strong>Proper Subset (A ⊂ B):</strong> A ⊆ B and A ≠ B (conversely, B is a
                superset of A, written B ⊃ A). A set is not a proper subset of itself.
              </li>
              <li>
                A finite set with n elements has <SetExpression>2ⁿ − 1</SetExpression> proper
                subsets.
              </li>
            </ul>
          </aside>
          <SetVennDiagram kind="subset" caption="Figure 1.3: Subset Relationship (A ⊆ B)" />

          <WorkedExample title="Worked Example · Subsets">
            <p>
              Let <SetExpression>A = {'{1, 2, 3}'}</SetExpression> and{' '}
              <SetExpression>B = {'{1, 2, 3, 4}'}</SetExpression>. Since{' '}
              <SetExpression>n(A) = 3</SetExpression>:
            </p>
            <ul>
              <li>
                Total subsets = <SetExpression>2³ = 8</SetExpression>:{' '}
                <SetExpression>
                  {'{1}, {2}, {3}, {1, 2}, {2, 3}, {1, 3}, {1, 2, 3}, { }'}
                </SetExpression>.
              </li>
              <li>
                Proper subsets of A in B = <SetExpression>2³ − 1 = 7</SetExpression> (all
                except <SetExpression>{'{1, 2, 3}'}</SetExpression>).
              </li>
            </ul>
          </WorkedExample>
        </section>

        <section aria-labelledby="set-operations-heading" className="lesson-part">
          <p className="lesson-part-label">Part 2</p>
          <h2 id="set-operations-heading">Operations on Sets &amp; Venn Diagrams</h2>

          <div className="lesson-callout lesson-definition">
            <h3>Set Operations</h3>
            <ul className="operation-legend">
              <li>Union: A ∪ B</li>
              <li>Intersection: A ∩ B</li>
              <li>Disjoint: A ∩ B = ∅</li>
              <li>Complement: A′</li>
              <li>Difference: A − B (A \ B)</li>
              <li>Symmetric Difference: A Δ B</li>
            </ul>
          </div>

          <div className="set-operations-grid">
            <SetVennDiagram kind="union" caption="Union (A ∪ B)" />
            <SetVennDiagram kind="intersection" caption="Intersection (A ∩ B)" />
            <SetVennDiagram kind="disjoint" caption="Disjoint sets (A ∩ B = ∅)" />
            <SetVennDiagram kind="complement" caption="Absolute Complement (A′)" />
            <SetVennDiagram kind="difference" caption="Difference (A − B or A \\ B)" />
            <SetVennDiagram kind="symmetric-difference" caption="Symmetric Difference (A Δ B)" />
          </div>

          <aside className="lesson-callout lesson-definition">
            <h3>Set Operations &amp; Key Laws</h3>
            <ol>
              <li>
                <strong>Union (A ∪ B):</strong>{' '}
                <SetExpression>{'{ x | x ∈ A or x ∈ B }'}</SetExpression>.
              </li>
              <li>
                <strong>Intersection (A ∩ B):</strong>{' '}
                <SetExpression>{'{ x | x ∈ A and x ∈ B }'}</SetExpression>. Laws:{' '}
                <SetExpression>∅ ∩ A = ∅</SetExpression>; <SetExpression>U ∩ A = A</SetExpression>;{' '}
                <SetExpression>A ∩ B = B ∩ A</SetExpression>;{' '}
                <SetExpression>(A ∩ B) ∩ C = A ∩ (B ∩ C)</SetExpression>.
              </li>
              <li>
                <strong>Absolute Complement (A′):</strong>{' '}
                <SetExpression>{'{ x | x ∈ U and x ∉ A }'}</SetExpression>. De Morgan&apos;s Laws:{' '}
                <SetExpression>(A ∪ B)′ = A′ ∩ B′</SetExpression> and{' '}
                <SetExpression>(A ∩ B)′ = A′ ∪ B′</SetExpression>.
              </li>
              <li>
                <strong>Difference (A − B or A \ B):</strong>{' '}
                <SetExpression>{'{ x | x ∈ A and x ∉ B }'}</SetExpression>. Theorem 1.1:{' '}
                <SetExpression>(A′)′ = A</SetExpression>; <SetExpression>A′ = U − A</SetExpression>;{' '}
                <SetExpression>A − B = A ∩ B′</SetExpression>;{' '}
                <SetExpression>A ⊆ B ⇔ B′ ⊆ A′</SetExpression>.
              </li>
              <li>
                <strong>Symmetric Difference (A Δ B):</strong>{' '}
                <SetExpression>(A \ B) ∪ (B \ A) = (A ∪ B) \ (A ∩ B)</SetExpression>.
              </li>
              <li>
                <strong>Cartesian Product (A × B):</strong> Set of all ordered pairs{' '}
                <SetExpression>{'{ (a, b) : a ∈ A and b ∈ B }'}</SetExpression>.
              </li>
            </ol>
          </aside>

          <h3 className="lesson-subheading">Worked Examples · Operations on Sets</h3>
          <WorkedExample title="Union &amp; Intersection">
            <p>
              For <SetExpression>A = {'{0, 1, 3, 5, 7}'}</SetExpression> and{' '}
              <SetExpression>B = {'{1, 2, 3, 4, 6, 7}'}</SetExpression>,{' '}
              <SetExpression>A ∪ B = {'{0, 1, 2, 3, 4, 5, 6, 7}'}</SetExpression> and{' '}
              <SetExpression>A ∩ B = {'{1, 3, 7}'}</SetExpression>.
            </p>
          </WorkedExample>
          <WorkedExample title="Complement &amp; Difference">
            <p>
              Let <SetExpression>U = {'{0, 1, ..., 9}'}</SetExpression>,{' '}
              <SetExpression>A = {'{0, 2, 4, 6, 8}'}</SetExpression>,{' '}
              <SetExpression>B = {'{2, 3, 5, 7}'}</SetExpression>. Then{' '}
              <SetExpression>A − B = {'{0, 4, 6, 8}'}</SetExpression>,{' '}
              <SetExpression>B − A = {'{3, 5, 7}'}</SetExpression>, and{' '}
              <SetExpression>U − (A ∪ B) = {'{1, 9}'}</SetExpression>.
            </p>
          </WorkedExample>
          <WorkedExample title="Symmetric Difference">
            <p>
              For <SetExpression>A = {'{1, 2, 4, 5, 8}'}</SetExpression> and{' '}
              <SetExpression>B = {'{2, 3, 5, 7}'}</SetExpression>,{' '}
              <SetExpression>A \ B = {'{1, 4, 8}'}</SetExpression> and{' '}
              <SetExpression>B \ A = {'{3, 7}'}</SetExpression>, so{' '}
              <SetExpression>A Δ B = {'{1, 3, 4, 7, 8}'}</SetExpression>.
            </p>
          </WorkedExample>
          <WorkedExample title="Cartesian Product">
            <p>
              For <SetExpression>A = {'{1, 2}'}</SetExpression> and{' '}
              <SetExpression>B = {'{a, b}'}</SetExpression>,{' '}
              <SetExpression>A × B = {'{ (1, a), (1, b), (2, a), (2, b) }'}</SetExpression> and{' '}
              <SetExpression>B × A = {'{ (a, 1), (a, 2), (b, 1), (b, 2) }'}</SetExpression>.
            </p>
          </WorkedExample>
        </section>

        <section aria-labelledby="lesson-two-practice-heading" className="lesson-part practice-check">
          <p className="lesson-part-label">Practice Check</p>
          <h2 id="lesson-two-practice-heading">Practice Check</h2>
          <aside className="lesson-callout lesson-note">
            <p>
              This PDF contains worked examples but does not include separate practice questions
              or an answer key.
            </p>
          </aside>
        </section>
      </div>
    </article>
  )
}
