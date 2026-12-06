const PDF_PATH = '/pdfs/Track1_Foundations_Numbers_Algebra.pdf'

function MembershipDiagram() {
  return (
    <figure className="sets-figure">
      <svg
        aria-labelledby="membership-title membership-description"
        className="membership-diagram"
        role="img"
        viewBox="0 0 480 250"
      >
        <title id="membership-title">Figure 1.1: Element Membership</title>
        <desc id="membership-description">
          A is a set inside the universal set U. Element a is inside A, while element b is
          outside A but inside U.
        </desc>
        <rect className="universal-set" height="190" rx="8" width="420" x="30" y="30" />
        <text className="diagram-label" x="45" y="55">
          U
        </text>
        <circle className="set-circle" cx="205" cy="135" r="75" />
        <text className="diagram-label" x="195" y="83">
          A
        </text>
        <circle className="element-dot" cx="188" cy="137" r="5" />
        <text className="element-label" x="168" y="164">
          a (a ∈ A)
        </text>
        <circle className="element-dot" cx="365" cy="137" r="5" />
        <text className="element-label" x="320" y="164">
          b (b ∉ A)
        </text>
      </svg>
      <figcaption>Figure 1.1: Element Membership (a ∈ A and b ∉ A)</figcaption>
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

export default function SetsElementsLesson() {
  return (
    <article className="sets-lesson">
      <header className="lesson-banner">
        <span className="lesson-track-tag">Track 1: Foundations, Numbers &amp; Algebra</span>
        <h1>Unit 1.1: Sets &amp; Set Operations</h1>
        <p>Lesson 1: Sets, Elements, and Set Descriptions</p>
        <span className="lesson-curriculum">
          KALAB Academy · Unified Mathematics Curriculum
        </span>
      </header>

      <a className="offline-download" download href={PDF_PATH}>
        View / Download PDF
      </a>

      <div className="lesson-body">
        <aside className="lesson-roadmap">
          <p className="lesson-part-label">Unit 1.1 Overview</p>
          <h2>Curriculum Roadmap</h2>
          <div className="lesson-roadmap-grid">
            <section>
              <strong>Part 1</strong>
              <p>Sets &amp; set descriptions: membership, roster notation, and set-builder notation.</p>
            </section>
            <section>
              <strong>Part 2</strong>
              <p>Set types, subsets, Venn diagrams, operations, De Morgan&apos;s laws, and Cartesian products.</p>
            </section>
            <section>
              <strong>Part 3</strong>
              <p>Cardinality, overlapping and disjoint sets, surveys, and a 3-step strategy.</p>
            </section>
          </div>
        </aside>

        <section aria-labelledby="sets-elements-heading" className="lesson-part">
          <p className="lesson-part-label">Part 1</p>
          <h2 id="sets-elements-heading">Sets and Elements</h2>

          <aside className="lesson-callout lesson-definition">
            <h3>Definition · Set &amp; Element Membership</h3>
            <p>
              A set is a collection of well-defined objects or elements. When we say a set is
              well-defined, we mean that if an object is given, we are able to determine whether
              the object is in the set or not.
            </p>
            <ul>
              <li>Sets are denoted by capital letters: A, B, C, X, Y, Z.</li>
              <li>Elements of a set are denoted by small letters: a, b, c, x, y, z.</li>
              <li>
                Belongs to (∈): We write <span className="math-expression">a ∈ A</span> if a is a
                member of set A.
              </li>
              <li>
                Does not belong to (∉): We write <span className="math-expression">b ∉ A</span> if
                b is not a member of set A.
              </li>
            </ul>
          </aside>

          <MembershipDiagram />

          <h3 className="lesson-subheading">Textbook Worked Examples</h3>
          <WorkedExample title="Example 1 · Well-Defined vs. Subjective Collections">
            <ol className="lesson-list-alpha">
              <li>
                The set of students in your class is a well-defined set since the members are
                clearly known.
              </li>
              <li>
                The collection of kind students in your school is not well-defined because
                &quot;kind&quot; is subjective and difficult to list objectively.
              </li>
              <li>
                Consider G as the set of vowel letters in the English alphabet. Then a ∈ G,
                o ∈ G, i ∈ G, but b ∉ G.
              </li>
            </ol>
          </WorkedExample>

          <WorkedExample title="Example 2 · Positive Even Numbers">
            <p>
              Suppose <span className="math-expression">A = {'{2, 4, 6, 8, ...}'}</span> is the
              set of positive even numbers. Then:
            </p>
            <ul className="lesson-inline-list">
              <li>4 ∈ A</li>
              <li>5 ∉ A</li>
              <li>−2 ∉ A</li>
              <li>0 ∉ A</li>
            </ul>
          </WorkedExample>
        </section>

        <section aria-labelledby="describe-sets-heading" className="lesson-part">
          <p className="lesson-part-label">Part 2</p>
          <h2 id="describe-sets-heading">Methods of Describing Sets</h2>

          <h3 className="lesson-subheading">i) Verbal Method (Statement Form)</h3>
          <p>
            In this method, the well-defined description of the elements of the set is written in
            an ordinary English statement form (in words).
          </p>
          <WorkedExample title="Examples · Verbal Method">
            <ol className="lesson-list-alpha">
              <li>The set of whole numbers greater than 1 and less than 20.</li>
              <li>The set of students in this mathematics class.</li>
            </ol>
          </WorkedExample>

          <h3 className="lesson-subheading">ii) Listing Methods</h3>
          <h4 className="lesson-small-heading">Complete vs. Partial Listing</h4>
          <ol className="lesson-list-alpha">
            <li>
              <strong>Complete Listing Method (Roster Method):</strong> All elements of the set
              are completely listed inside set braces {'{ }'}, separated by commas.
            </li>
            <li>
              <strong>Partial Listing Method:</strong> Used when listing all elements is difficult
              or impossible, using three dots (...) to indicate the pattern continues clearly.
            </li>
          </ol>
          <WorkedExample title="Examples · Listing Methods">
            <p>
              <strong>Complete Listing:</strong> Even positive integers less than 7 →{' '}
              <span className="math-expression">{'{2, 4, 6}'}</span>; English vowels →{' '}
              <span className="math-expression">{'{a, e, i, o, u}'}</span>.
            </p>
            <p>
              <strong>Partial Listing:</strong> Natural numbers less than 100 →{' '}
              <span className="math-expression">A = {'{1, 2, 3, ..., 99}'}</span>; Whole numbers
              → <span className="math-expression">𝕎 = {'{0, 1, 2, 3, ...}'}</span>.
            </p>
          </WorkedExample>

          <h3 className="lesson-subheading">iii) Set-Builder Method (Method of Defining Property)</h3>
          <aside className="lesson-callout lesson-definition">
            <h3>Set-Builder Notation &amp; Standard Number Sets</h3>
            <p>
              Described by a common property that every member must satisfy:{' '}
              <span className="math-expression">{'{ x | The condition that x satisfies }'}</span>
            </p>
            <ul className="number-set-list">
              <li>
                Natural Numbers (ℕ): <span className="math-expression">ℕ = {'{1, 2, 3, ...}'}</span>
              </li>
              <li>
                Whole Numbers (𝕎): <span className="math-expression">𝕎 = {'{0, 1, 2, 3, ...}'}</span>
              </li>
              <li>
                Integers (ℤ):{' '}
                <span className="math-expression">ℤ = {'{..., −3, −2, −1, 0, 1, 2, 3, ...}'}</span>
              </li>
            </ul>
          </aside>
          <WorkedExample title="Examples · Set-Builder Method">
            <ol className="lesson-list-roman">
              <li>
                Set <span className="math-expression">A = {'{1, 2, 3, ..., 10}'}</span> is written
                as:{' '}
                <span className="math-expression">
                  A = {'{ x | x ∈ ℕ and x < 11 }'}
                </span>
                <p>
                  (Read as: &quot;A is the set of all elements of natural numbers less than
                  11&quot;).
                </p>
              </li>
              <li>
                Set <span className="math-expression">B = {'{0, 2, 4, ...}'}</span> is written
                as:{' '}
                <span className="math-expression">
                  B = {'{ x | x ∈ ℤ and x is a non-negative even integer }'}
                </span>
                <p>
                  or <span className="math-expression">B = {'{ 2x | x = 0, 1, 2, 3, ... }'}</span>{' '}
                  or <span className="math-expression">B = {'{ 2x | x ∈ 𝕎 }'}</span>.
                </p>
              </li>
            </ol>
          </WorkedExample>
        </section>

        <section aria-labelledby="practice-check-heading" className="lesson-part practice-check">
          <p className="lesson-part-label">Practice Check</p>
          <h2 id="practice-check-heading">Unified Practice Check</h2>
          <aside className="lesson-callout lesson-example">
            <ol>
              <li>Write G = {'{ }'} if G is the set of natural numbers strictly between 5 and 6.</li>
              <li>Use set-builder notation for {'{1, 2, 3, ..., 10}'}.</li>
              <li>For A = {'{1, 2, 3}'}, list all 8 subsets.</li>
              <li>If n(A) = 20, n(B) = 28, and n(A ∪ B) = 36, find n(A ∩ B).</li>
            </ol>
          </aside>
        </section>
      </div>
    </article>
  )
}
