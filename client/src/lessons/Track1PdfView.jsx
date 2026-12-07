import { useMemo, useState } from 'react'

const LETTERS = ['A', 'B', 'C', 'D']

const STRUCTURED_TABLES = {
  'M_T1_4_L1': {
    marker: 'Interval Type',
    endMarker: 'KEY RULE FOR INFINITY SYMBOLS',
    headers: ['Interval Type', 'Interval Notation', 'Set-Builder Form', 'Number Line Endpoint'],
    rows: [
      ['Closed Interval', '[a, b]', '{x ∈ ℝ | a ≤ x ≤ b}', 'Filled-in (closed) dots at a and b'],
      ['Open Interval', '(a, b)', '{x ∈ ℝ | a < x < b}', 'Open (unfilled) dots at a and b'],
      ['Half-Open Intervals', '[a, b) or (a, b]', '{x | a ≤ x < b} or {x | a < x ≤ b}', 'Closed dot on bracket side, open dot on parenthesis side'],
      ['Unbounded Rays', '(−∞, a) or [b, ∞)', '{x | x < a} or {x | x ≥ b}', 'Arrow extending left (−∞) or right (+∞)'],
    ],
  },
  'M_T1_2_L3': {
    marker: 'Inequality Interval Number Line Representation Description',
    endMarker: 'Figure 2.8(b)',
    headers: ['Inequality', 'Interval', 'Number Line Representation', 'Description'],
    rows: [
      ['a < x < b', '(a, b)', 'Open circles at a and b, shaded between', 'Open interval: strictly between a and b'],
      ['a ≤ x < b', '[a, b)', 'Filled circle at a, open circle at b', 'Half-open: includes a, excludes b'],
      ['a < x ≤ b', '(a, b]', 'Open circle at a, filled circle at b', 'Half-open: excludes a, includes b'],
      ['a ≤ x ≤ b', '[a, b]', 'Filled circles at both a and b', 'Closed interval: includes both a and b'],
      ['x > a / x ≥ a', '(a, ∞) / [a, ∞)', 'Ray extending right from a (open/filled)', 'Unbounded to the right'],
      ['x < a / x ≤ a', '(−∞, a) / (−∞, a]', 'Ray extending left from a (open/filled)', 'Unbounded to the left'],
    ],
  },
  'M_T1_4_L3': [
    {
      marker: 'Factors / Intervals',
      endMarker: 'Step 3:',
      headers: ['Factor', 'x < −3', 'x = −3', '−3 < x < 4', 'x = 4', 'x > 4'],
      rows: [
        ['x − 4', '−', '−', '−', '0', '+'],
        ['x + 3', '−', '0', '+', '+', '+'],
        ['(x − 4)(x + 3)', '+', '0', '−', '0', '+'],
      ],
    },
    {
      marker: 'Everyday Phrase Symbol Everyday Phrase Symbol',
      endMarker: 'WORKED EXAMPLE 2:',
      headers: ['Everyday phrase', 'Symbol', 'Everyday phrase', 'Symbol'],
      rows: [
        ['is less than / fewer than', '<', 'is greater than / exceeds', '>'],
        ['is at most / no more than / maximum', '≤', 'is at least / no less than / minimum', '≥'],
      ],
    },
  ],
  'M_T1_2_L1': {
    marker: 'Divisor Divisibility Test Rule',
    endMarker: '4. Prime Factorization',
    headers: ['Divisor', 'Divisibility test', 'Example using 2,334'],
    rows: [
      ['2', 'The last digit is even.', '4 → divisible'],
      ['3', 'The sum of the digits is divisible by 3.', '2 + 3 + 3 + 4 = 12 → divisible'],
      ['4', 'The last two digits form a number divisible by 4.', '34 → not divisible'],
      ['5', 'The last digit is 0 or 5.', '4 → not divisible'],
      ['6', 'The number is divisible by both 2 and 3.', 'Divisible by 2 and 3'],
      ['8', 'The last three digits form a number divisible by 8.', '334 → not divisible'],
      ['9', 'The sum of the digits is divisible by 9.', '12 → not divisible'],
      ['10', 'The last digit is 0.', '4 → not divisible'],
    ],
  },
  'M_T1_3_L2': {
    marker: 'x 0 1 2 3 4 5 6',
    endMarker: '2. Substitution',
    headers: ['x', '0', '1', '2', '3', '4', '5', '6'],
    rows: [
      ['y = −2x + 15', '15', '13', '11', '9', '7', '5', '3'],
      ['y = 3x − 5', '−5', '−2', '1', '4', '7', '10', '13'],
    ],
  },
  'M_T1_4_L2': {
    marker: 'CORE EQUIVALENCE RULES',
    endMarker: 'WORKED EXAMPLE 1:',
    headers: ['Form', 'Equivalent compound form', 'Connector', 'Solution shape'],
    rows: [
      ['|k| < c', '−c < k < c', 'AND (intersection)', 'One bounded open interval'],
      ['|k| ≤ c', '−c ≤ k ≤ c', 'AND (intersection)', 'One bounded closed interval'],
      ['|k| > c', 'k < −c or k > c', 'OR (union)', 'Two disjoint open rays'],
      ['|k| ≥ c', 'k ≤ −c or k ≥ c', 'OR (union)', 'Two disjoint closed rays'],
    ],
  },
}

function renderStructuredTable(text, key, contentId) {
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean)
  const configuredTables = STRUCTURED_TABLES[contentId]
  const tables = Array.isArray(configuredTables) ? configuredTables : [configuredTables]
  const table = tables.find((candidate) =>
    candidate && lines.some((line) => line.startsWith(candidate.marker)),
  )
  if (!table) return null

  const start = lines.findIndex((line) => line.startsWith(table.marker))
  if (start < 0) return null

  const end = lines.findIndex((line, index) => index > start && line.startsWith(table.endMarker))
  const tableEnd = end < 0 ? lines.length : end
  const before = lines.slice(0, start).join(' ')
  const after = lines.slice(tableEnd).join(' ')

  return (
    <div className="pdf-source-block" key={key}>
      {before && <p>{before}</p>}
      <div className="pdf-table-scroll">
        <table className="pdf-table">
          <thead>
            <tr>{table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {after && containsNativeFigure(after) && <NativeFigure text={after} />}
      {after && <p>{after}</p>}
    </div>
  )
}

function renderParagraph(text, key, contentId) {
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean)
  if (lines.length === 0) return null

  const table = renderStructuredTable(text, key, contentId)
  if (table) return table

  const content = lines.join(' ')
  if (contentId === 'M_T1_4_L1' && content.includes('Figure 1.4.1:')) {
    return (
      <div className="pdf-source-block" key={key}>
        <LinearSystemGraph />
        <p>{content}</p>
      </div>
    )
  }
  if (contentId === 'M_T1_4_L3' && content.includes('Figure 1.4.2:')) {
    return (
      <div className="pdf-source-block" key={key}>
        <QuadraticSignGraph />
        <p>{content}</p>
      </div>
    )
  }
  if (containsNativeFigure(content)) {
    return (
      <div className="pdf-source-block" key={key}>
        <NativeFigure text={content} />
        <p>{content}</p>
      </div>
    )
  }

  const partHeading = lines[0].match(/^(Part \d+):\s*(.*)$/)

  if (partHeading) {
    return (
      <div className="pdf-source-block" key={key}>
        <section className="lesson-part pdf-part">
          <p className="lesson-part-label">{partHeading[1]}</p>
          <h2>{partHeading[2]}</h2>
        </section>
        {lines.length > 1 && <p>{lines.slice(1).join(' ')}</p>}
      </div>
    )
  }

  const practiceHeading = lines[0].match(/^(?:LESSON \d+ )?PRACTICE CHECK\b/i)
  if (practiceHeading) {
    return (
      <section className="lesson-part practice-check" key={key}>
        <p className="lesson-part-label">Practice Check</p>
        <h2>Unified Practice Check</h2>
        {lines.length > 1 && <p>{lines.slice(1).join(' ')}</p>}
      </section>
    )
  }

  const calloutHeading = lines[0].match(
    /^(DEFINITIONS?\b.*|THEOREMS?\b.*|IMPORTANT NOTES?\b.*|CORE EQUIVALENCE RULES\b.*|RADICAL LAWS\b.*|PROPERTIES OF INEQUALITIES\b.*)$/i,
  )
  if (calloutHeading) {
    return (
      <div className="pdf-source-block" key={key}>
        <aside className="lesson-callout lesson-definition">
          <h3>{calloutHeading[1]}</h3>
          {lines.length > 1 && <p>{lines.slice(1).join(' ')}</p>}
        </aside>
      </div>
    )
  }

  if (/(SPECIAL CASE|STRATEGY|PROCEDURE|METHOD \d|EDGE CASE)/i.test(lines[0])) {
    return (
      <aside className="lesson-callout lesson-strategy" key={key}>
        <h3>{lines[0]}</h3>
        {lines.length > 1 && <p>{lines.slice(1).join(' ')}</p>}
      </aside>
    )
  }

  if (/^(NOTE|IMPORTANT|REMEMBER)\b/i.test(content)) {
    return (
      <aside className="lesson-callout lesson-note" key={key}>
        <p>{content}</p>
      </aside>
    )
  }

  if (/^(TEXTBOOK )?WORKED EXAMPLES?\b|^Examples? ·|^Example \d/i.test(lines[0])) {
    return (
      <div className="pdf-source-block" key={key}>
        <aside className="lesson-callout lesson-example">
          <h3>{lines[0]}</h3>
          {lines.length > 1 && <p>{lines.slice(1).join(' ')}</p>}
        </aside>
      </div>
    )
  }

  const numberedHeading = lines[0].match(/^\d+\.\s+([A-Z][^:]{2,})$/)
  if (numberedHeading) {
    return (
      <div className="pdf-source-block" key={key}>
        <h3 className="lesson-subheading">{numberedHeading[1]}</h3>
        {lines.length > 1 && <p>{lines.slice(1).join(' ')}</p>}
      </div>
    )
  }

  if (/^[A-Z\d][A-Z\d\s:•&(),./'’+-]{6,}$/.test(lines[0]) || /^(ACTIVITY|FIGURE|PRACTICE CHECK)\b/i.test(lines[0])) {
    return (
      <div className="pdf-source-block" key={key}>
        <h3 className="lesson-subheading">{lines[0]}</h3>
        {lines.length > 1 && <p>{lines.slice(1).join(' ')}</p>}
      </div>
    )
  }

  if (lines.every((line) => /^[-•]\s/.test(line))) {
    return (
      <ul className="lesson-list-alpha" key={key}>
        {lines.map((line) => <li key={line}>{line.replace(/^[-•]\s*/, '')}</li>)}
      </ul>
    )
  }

  return <p key={key}>{content}</p>
}

function splitSourceBlocks(text) {
  const headingPattern =
    /^(?:Part \d+:|(?:LESSON \d+ )?PRACTICE CHECK\b|(?:DEFINITIONS?\b|THEOREMS?\b|IMPORTANT NOTES?\b|CORE EQUIVALENCE RULES\b|RADICAL LAWS\b|PROPERTIES OF INEQUALITIES\b|TEXTBOOK WORKED EXAMPLES?\b|WORKED EXAMPLES?\b|Example \d+\b|Examples? ·|SPECIAL CASE|SUMMARY OF SPECIAL CASES|.*\bSTRATEGY\b|.*\bPROCEDURE\b|METHOD \d\b|FIGURE \d|Number line graph\b|DIVISIBILITY RULES\b|\d+\.\s+[A-Z][A-Za-z0-9 ,&()’'/-]{2,}$))/i
  const blocks = []
  let current = []

  for (const line of text.split('\n')) {
    if (headingPattern.test(line.trim()) && current.length > 0) {
      blocks.push(current.join('\n'))
      current = []
    }
    current.push(line)
  }

  if (current.length > 0) blocks.push(current.join('\n'))
  return blocks
}

function PdfText({ text, pageIndex, contentId }) {
  const paragraphs = splitSourceBlocks(text)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

  return (
    <section aria-label={`Lesson content ${pageIndex + 1}`} className="pdf-source-page">
      {paragraphs.map((paragraph, index) => renderParagraph(paragraph, `${pageIndex}-${index}`, contentId))}
    </section>
  )
}

function Explanation({ question }) {
  const steps = question.explanation.split(/\n+/).map((step) => step.trim()).filter(Boolean)
  return (
    <div className="answer-explanation">
      <p><strong>Correct answer: {question.correctAnswer}. {question.options[LETTERS.indexOf(question.correctAnswer)]}</strong></p>
      {steps.map((step, index) => <p key={`${question.id}-step-${index}`}>{step}</p>)}
    </div>
  )
}

function QuestionDiagram({ diagram }) {
  if (diagram.type === 'venn') {
    return (
      <figure className="sets-figure textbook-diagram">
        <svg
          aria-labelledby="test-venn-title test-venn-description"
          role="img"
          viewBox="0 0 520 230"
        >
          <title id="test-venn-title">Student enrollment Venn diagram</title>
          <desc id="test-venn-description">
            {diagram.universe}: {diagram.leftOnly} study Mathematics only, {diagram.intersection}
            {' '}study both, {diagram.rightOnly} study Physics only, and {diagram.outside} study neither.
          </desc>
          <rect className="universal-set" height="190" rx="8" width="480" x="20" y="20" />
          <text className="diagram-label" x="35" y="45">U ({diagram.universe})</text>
          <circle className="set-circle" cx="210" cy="120" r="72" />
          <circle className="set-circle" cx="310" cy="120" r="72" />
          <text className="diagram-label" x="160" y="65">M</text>
          <text className="diagram-label" x="340" y="65">P</text>
          <text className="element-label" x="158" y="124">{diagram.leftOnly}</text>
          <text className="element-label" x="252" y="124">{diagram.intersection}</text>
          <text className="element-label" x="348" y="124">{diagram.rightOnly}</text>
          <text className="element-label" x="440" y="175">{diagram.outside}</text>
        </svg>
        <figcaption>Mathematics and Physics enrollment</figcaption>
      </figure>
    )
  }

  if (diagram.type === 'numberLine') {
    const start = 65
    const end = 495
    const span = diagram.maximum - diagram.minimum
    const position = (value) => start + ((value - diagram.minimum) / span) * (end - start)
    const leftEndpoint = position(diagram.endpoints[0])
    const rightEndpoint = position(diagram.endpoints[1])
    const ticks = Array.from({ length: span + 1 }, (_, index) => diagram.minimum + index)

    return (
      <figure className="sets-figure textbook-diagram">
        <svg
          aria-labelledby="test-numberline-title test-numberline-description"
          role="img"
          viewBox="0 0 560 140"
        >
          <title id="test-numberline-title">Absolute value inequality solution on a number line</title>
          <desc id="test-numberline-description">
            Closed endpoints at {diagram.endpoints[0]} and {diagram.endpoints[1]}, with shading outward.
          </desc>
          <line className="number-line" x1={start} x2={end} y1="58" y2="58" />
          <path className="number-line-arrow" d={`M ${start + 12} 50 L ${start} 58 L ${start + 12} 66`} />
          <path className="number-line-arrow" d={`M ${end - 12} 50 L ${end} 58 L ${end - 12} 66`} />
          {ticks.map((value) => (
            <g key={value}>
              <line className="number-line-tick" x1={position(value)} x2={position(value)} y1="51" y2="65" />
              <text className="number-line-label" textAnchor="middle" x={position(value)} y="92">{value}</text>
            </g>
          ))}
          <line className="number-line-ray" x1={start + 5} x2={leftEndpoint} y1="58" y2="58" />
          <line className="number-line-ray" x1={rightEndpoint} x2={end - 5} y1="58" y2="58" />
          <circle className="number-line-closed-point" cx={leftEndpoint} cy="58" r="7" />
          <circle className="number-line-closed-point" cx={rightEndpoint} cy="58" r="7" />
        </svg>
        <figcaption>Solution set: x ≤ −3 or x ≥ 1</figcaption>
      </figure>
    )
  }

  return null
}

function LinearSystemGraph() {
  const x = (value) => 55 + ((value + 4) / 8) * 400
  const y = (value) => 25 + ((12 - value) / 18) * 260
  const region = [[-5 / 3, 5 / 3], [3.5, 12], [4, 12], [4, -4]]

  return (
    <figure className="sets-figure textbook-diagram">
      <svg aria-labelledby="linear-system-title linear-system-description" role="img" viewBox="0 0 500 320">
        <title id="linear-system-title">Graph of y less than 2x plus 5 and y greater than negative x</title>
        <desc id="linear-system-description">
          Two dashed boundary lines intersect at negative five thirds, five thirds. The shared solution
          region is shaded between the lines to the right of their intersection.
        </desc>
        {Array.from({ length: 9 }, (_, index) => {
          const value = index - 4
          return <line className="graph-grid-line" key={`x-${value}`} x1={x(value)} x2={x(value)} y1="25" y2="285" />
        })}
        {Array.from({ length: 7 }, (_, index) => {
          const value = index * 3 - 6
          return <line className="graph-grid-line" key={`y-${value}`} x1="55" x2="455" y1={y(value)} y2={y(value)} />
        })}
        <polygon className="graph-solution-region" points={region.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')} />
        <line className="graph-axis" x1={x(-4)} x2={x(4)} y1={y(0)} y2={y(0)} />
        <line className="graph-axis" x1={x(0)} x2={x(0)} y1={y(-6)} y2={y(12)} />
        <line className="graph-boundary graph-boundary-first" x1={x(-4)} x2={x(3.5)} y1={y(-3)} y2={y(12)} />
        <line className="graph-boundary graph-boundary-second" x1={x(-4)} x2={x(4)} y1={y(4)} y2={y(-4)} />
        <text className="diagram-label" x="355" y="52">y = 2x + 5</text>
        <text className="diagram-label" x="360" y="210">y = −x</text>
      </svg>
      <figcaption>Graphical solution of y &lt; 2x + 5 and y &gt; −x</figcaption>
    </figure>
  )
}

function QuadraticSignGraph() {
  const x = (value) => 55 + ((value + 4) / 9) * 400
  const y = (value) => 25 + ((10 - value) / 25) * 220
  const curve = Array.from({ length: 91 }, (_, index) => {
    const value = -4 + index / 10
    return [x(value), y((value - 4) * (value + 3))]
  })
  const curvePath = curve.map(([a, b], index) => `${index === 0 ? 'M' : 'L'} ${a} ${b}`).join(' ')
  const shaded = curve.filter((_, index) => index >= 10 && index <= 80)
  const shadePath = [
    `M ${x(-3)} ${y(0)}`,
    ...shaded.map(([a, b]) => `L ${a} ${b}`),
    `L ${x(4)} ${y(0)}`,
    'Z',
  ].join(' ')

  return (
    <figure className="sets-figure textbook-diagram">
      <svg aria-labelledby="quadratic-graph-title quadratic-graph-description" role="img" viewBox="0 0 500 280">
        <title id="quadratic-graph-title">Graph of (x minus 4)(x plus 3)</title>
        <desc id="quadratic-graph-description">
          The upward-opening parabola crosses the x-axis at negative 3 and 4 and is below the axis
          strictly between those roots.
        </desc>
        <line className="graph-axis" x1="55" x2="455" y1={y(0)} y2={y(0)} />
        <line className="graph-axis" x1={x(0)} x2={x(0)} y1="25" y2="245" />
        <path className="graph-solution-region" d={shadePath} />
        <path className="quadratic-curve" d={curvePath} />
        <circle className="graph-root" cx={x(-3)} cy={y(0)} r="5" />
        <circle className="graph-root" cx={x(4)} cy={y(0)} r="5" />
        <text className="number-line-label" textAnchor="middle" x={x(-3)} y={y(0) + 22}>−3</text>
        <text className="number-line-label" textAnchor="middle" x={x(4)} y={y(0) + 22}>4</text>
      </svg>
      <figcaption>The parabola dips below the x-axis between x = −3 and x = 4.</figcaption>
    </figure>
  )
}

function FigureFrame({ title, description, caption, viewBox, children }) {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return (
    <figure className="sets-figure textbook-diagram">
      <svg aria-labelledby={`${id}-title ${id}-description`} role="img" viewBox={viewBox}>
        <title id={`${id}-title`}>{title}</title>
        <desc id={`${id}-description`}>{description}</desc>
        {children}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function NativeFigure({ text }) {
  if (text.includes('Figure 1.1: Relationship between Natural')) {
    return (
      <FigureFrame
        caption="Figure 1.1: Relationship between Natural Numbers (ℕ) and Integers (ℤ)"
        description="Natural numbers form a subset of the integers."
        title="Natural numbers are a subset of integers"
        viewBox="0 0 440 190"
      >
        <rect className="universal-set" height="140" rx="8" width="360" x="40" y="25" />
        <text className="diagram-label" x="55" y="50">Integers (ℤ)</text>
        <rect className="set-circle" height="65" rx="8" width="150" x="130" y="75" />
        <text className="diagram-label" x="150" y="112">Natural Numbers (ℕ)</text>
        <text className="element-label" x="153" y="132">1, 2, 3, ...</text>
        <text className="element-label" x="260" y="155">..., −2, −1, 0</text>
      </FigureFrame>
    )
  }

  if (text.includes('Figure 2.1 (p. 40): GCF(36, 56) = 4')) {
    return (
      <FigureFrame
        caption="Figure 2.1 (p. 40): GCF(36, 56) = 4"
        description="The common factors of 36 and 56 are 1, 2, and 4; the greatest is 4."
        title="Common factors of 36 and 56"
        viewBox="0 0 480 210"
      >
        <rect className="universal-set" height="170" rx="8" width="440" x="20" y="20" />
        <circle className="set-circle" cx="190" cy="105" r="67" />
        <circle className="set-circle" cx="290" cy="105" r="67" />
        <text className="diagram-label" x="125" y="53">Factors of 36</text>
        <text className="diagram-label" x="290" y="53">Factors of 56</text>
        <text className="element-label" x="105" y="110">3, 6, 9, 12, 18, 36</text>
        <text className="element-label" x="228" y="110">1, 2, 4</text>
        <text className="element-label" x="330" y="110">7, 8, 14, 28, 56</text>
        <text className="diagram-label" x="190" y="180">GCF = 4</text>
      </FigureFrame>
    )
  }

  if (text.includes('Figure 2.2 (p. 45): Number Hierarchy')) {
    return (
      <FigureFrame
        caption="Figure 2.2 (p. 45): Number Hierarchy"
        description="Natural numbers are contained in integers, which are contained in rational numbers."
        title="Number hierarchy"
        viewBox="0 0 460 190"
      >
        <rect className="universal-set" height="150" rx="8" width="420" x="20" y="20" />
        <text className="diagram-label" x="35" y="45">Rational Numbers (ℚ)</text>
        <rect className="set-circle" height="92" rx="8" width="290" x="105" y="60" />
        <text className="diagram-label" x="120" y="84">Integers (ℤ)</text>
        <rect className="hierarchy-inner" height="42" rx="6" width="130" x="185" y="97" />
        <text className="diagram-label" x="208" y="123">Natural (ℕ)</text>
      </FigureFrame>
    )
  }

  if (text.includes('Figure 2.3 (p. 49): Locating')) {
    const points = [
      { x: 70, label: '−5' },
      { x: 195, label: '−5/2' },
      { x: 385, label: '4/3' },
      { x: 455, label: '3' },
    ]
    return (
      <FigureFrame
        caption="Figure 2.3 (p. 49): Locating −5, −5/2, 4/3, and 3 on the Number Line"
        description="The four values are marked at their relative positions on a real number line."
        title="Rational numbers located on a number line"
        viewBox="0 0 520 140"
      >
        <line className="number-line" x1="60" x2="480" y1="62" y2="62" />
        {points.map((point) => (
          <g key={point.label}>
            <circle className="number-line-closed-point" cx={point.x} cy="62" r="5" />
            <text className="number-line-label" textAnchor="middle" x={point.x} y="98">{point.label}</text>
          </g>
        ))}
        <path className="number-line-arrow" d="M 72 54 L 60 62 L 72 70 M 468 54 L 480 62 L 468 70" />
      </FigureFrame>
    )
  }

  if (text.includes('Figure 2.5 (p. 55): Locating √2')) {
    return (
      <FigureFrame
        caption="Figure 2.5 (p. 55): Locating √2 on the Number Line Using the Pythagorean Theorem"
        description="A right triangle with legs of length one has a hypotenuse of length square root of two."
        title="Constructing square root of two"
        viewBox="0 0 480 230"
      >
        <line className="number-line" x1="35" x2="455" y1="185" y2="185" />
        <path className="number-line-arrow" d="M 443 177 L 455 185 L 443 193" />
        <line className="graph-axis" x1="155" x2="245" y1="185" y2="185" />
        <line className="graph-axis" x1="245" x2="245" y1="95" y2="185" />
        <line className="graph-boundary graph-boundary-first" x1="155" x2="245" y1="185" y2="95" />
        <text className="diagram-label" x="190" y="208">1</text>
        <text className="diagram-label" x="252" y="145">1</text>
        <text className="diagram-label" x="185" y="125">√2</text>
        <text className="number-line-label" x="35" y="210">0</text>
        <text className="number-line-label" x="277" y="210">√2</text>
      </FigureFrame>
    )
  }

  if (text.includes('Figure 2.7 (p. 62): Real Numbers')) {
    return (
      <FigureFrame
        caption="Figure 2.7 (p. 62): Real Numbers (ℝ)"
        description="The real numbers include rational numbers and irrational numbers; the natural numbers are contained in the integers and rationals."
        title="Real number system"
        viewBox="0 0 480 220"
      >
        <rect className="universal-set" height="190" rx="8" width="440" x="20" y="15" />
        <text className="diagram-label" x="35" y="42">Real Numbers (ℝ)</text>
        <rect className="set-circle" height="125" rx="8" width="235" x="45" y="65" />
        <text className="diagram-label" x="58" y="90">Rational (ℚ)</text>
        <rect className="hierarchy-inner" height="60" rx="8" width="105" x="65" y="110" />
        <text className="element-label" x="76" y="135">Integers (ℤ)</text>
        <text className="element-label" x="80" y="155">Natural (ℕ)</text>
        <text className="diagram-label" x="315" y="120">Irrational numbers</text>
        <text className="element-label" x="325" y="145">√2, π, ...</text>
      </FigureFrame>
    )
  }

  if (text.includes('Figure 2.8(b) (p. 67): Graph of [-2, 3/2)')) {
    return (
      <FigureFrame
        caption="Figure 2.8(b) (p. 67): Graph of [−2, 3/2) — filled at −2, open at 3/2"
        description="The interval includes negative two and excludes three halves."
        title="Half-open interval on a number line"
        viewBox="0 0 500 140"
      >
        <line className="number-line" x1="55" x2="455" y1="60" y2="60" />
        <line className="number-line-ray" x1="175" x2="370" y1="60" y2="60" />
        <circle className="number-line-closed-point" cx="175" cy="60" r="7" />
        <circle className="number-line-open-point" cx="370" cy="60" r="7" />
        <text className="number-line-label" textAnchor="middle" x="175" y="98">−2</text>
        <text className="number-line-label" textAnchor="middle" x="370" y="98">3/2</text>
        <path className="number-line-arrow" d="M 67 52 L 55 60 L 67 68 M 443 52 L 455 60 L 443 68" />
      </FigureFrame>
    )
  }

  if (text.includes('Figure 3.0 (p. 106): Balance Scale Model')) {
    return (
      <FigureFrame
        caption="Figure 3.0 (p. 106): Balance Scale Model of an Equation (LHS = RHS)"
        description="A balanced scale models equality between the left-hand side and right-hand side."
        title="Balance scale model of an equation"
        viewBox="0 0 440 230"
      >
        <line className="graph-axis" x1="220" x2="220" y1="55" y2="185" />
        <path className="graph-axis" d="M 175 190 L 220 130 L 265 190 Z" />
        <line className="balance-beam" x1="80" x2="360" y1="78" y2="78" />
        <line className="graph-axis" x1="110" x2="110" y1="78" y2="125" />
        <line className="graph-axis" x1="330" x2="330" y1="78" y2="125" />
        <path className="balance-pan" d="M 70 125 Q 110 155 150 125 M 290 125 Q 330 155 370 125" />
        <rect className="balance-weight" height="30" rx="4" width="48" x="86" y="92" />
        <rect className="balance-weight" height="30" rx="4" width="48" x="306" y="92" />
        <text className="diagram-label" textAnchor="middle" x="110" y="113">LHS</text>
        <text className="diagram-label" textAnchor="middle" x="330" y="113">RHS</text>
      </FigureFrame>
    )
  }

  if (text.includes('Figure 3.1 (p. 108): Isosceles')) {
    return (
      <FigureFrame
        caption="Figure 3.1 (p. 108): Isosceles Triangle"
        description="An isosceles triangle has two equal sides."
        title="Isosceles triangle"
        viewBox="0 0 360 230"
      >
        <path className="triangle-outline" d="M 180 35 L 55 195 L 305 195 Z" />
        <line className="triangle-equal-mark" x1="110" x2="120" y1="108" y2="116" />
        <line className="triangle-equal-mark" x1="240" x2="250" y1="116" y2="108" />
        <text className="diagram-label" x="172" y="25">A</text>
        <text className="diagram-label" x="38" y="210">B</text>
        <text className="diagram-label" x="310" y="210">C</text>
      </FigureFrame>
    )
  }

  if (text.includes('Figure 3.4 (p. 122): Intersecting Lines')) {
    return (
      <FigureFrame
        caption="Figure 3.4 (p. 122): Intersecting, Parallel, and Coinciding Lines"
        description="Intersecting lines have one solution, parallel lines have no solution, and coinciding lines have infinitely many solutions."
        title="Three types of linear systems"
        viewBox="0 0 600 220"
      >
        {[0, 1, 2].map((panel) => {
          const offset = panel * 200
          return (
            <g key={panel}>
              <rect className="universal-set" height="145" width="180" x={offset + 10} y="12" />
              <line className="graph-axis" x1={offset + 28} x2={offset + 172} y1="130" y2="130" />
              <line className="graph-axis" x1={offset + 100} x2={offset + 100} y1="28" y2="168" />
              {panel === 0 && <><line className="graph-boundary graph-boundary-first" x1={offset + 45} x2={offset + 150} y1="150" y2="45" /><line className="graph-boundary graph-boundary-second" x1={offset + 45} x2={offset + 150} y1="55" y2="150" /></>}
              {panel === 1 && <><line className="graph-boundary graph-boundary-first" x1={offset + 35} x2={offset + 165} y1="70" y2="145" /><line className="graph-boundary graph-boundary-second" x1={offset + 35} x2={offset + 165} y1="42" y2="117" /></>}
              {panel === 2 && <><line className="graph-boundary graph-boundary-first" x1={offset + 35} x2={offset + 165} y1="145" y2="52" /><line className="graph-boundary graph-boundary-second" x1={offset + 35} x2={offset + 165} y1="145" y2="52" /></>}
              <text className="element-label" textAnchor="middle" x={offset + 100} y="195">
                {['One solution', 'No solution', 'Infinitely many'][panel]}
              </text>
            </g>
          )
        })}
      </FigureFrame>
    )
  }

  if (text.includes('Figure 3.5 (pp. 123–124): Solutions of |x| = 5')) {
    return (
      <FigureFrame
        caption="Figure 3.5 (pp. 123–124): Solutions of |x| = 5 at equal distance from zero"
        description="Negative five and positive five are each five units from zero."
        title="Absolute value as distance"
        viewBox="0 0 500 150"
      >
        <line className="number-line" x1="60" x2="440" y1="62" y2="62" />
        <line className="number-line-ray" x1="100" x2="400" y1="62" y2="62" />
        <circle className="number-line-closed-point" cx="100" cy="62" r="7" />
        <circle className="number-line-closed-point" cx="400" cy="62" r="7" />
        <text className="number-line-label" textAnchor="middle" x="100" y="98">−5</text>
        <text className="number-line-label" textAnchor="middle" x="250" y="98">0</text>
        <text className="number-line-label" textAnchor="middle" x="400" y="98">5</text>
        <path className="number-line-arrow" d="M 72 54 L 60 62 L 72 70 M 428 54 L 440 62 L 428 70" />
      </FigureFrame>
    )
  }

  return null
}

function containsNativeFigure(text) {
  return [
    'Figure 1.1:',
    'Figure 2.1 (p. 40):',
    'Figure 2.2 (p. 45):',
    'Figure 2.3 (p. 49):',
    'Figure 2.5 (p. 55):',
    'Figure 2.7 (p. 62):',
    'Figure 2.8(b)',
    'Figure 3.0 (p. 106):',
    'Figure 3.1 (p. 108):',
    'Figure 3.4 (p. 122):',
    'Figure 3.5 (pp. 123',
  ].some((marker) => text.includes(marker))
}

function shuffleQuestionOptions(question) {
  const correctIndex = LETTERS.indexOf(question.correctAnswer)
  const options = question.options.map((text, index) => ({ index, text }))

  for (let index = options.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const currentOption = options[index]
    options[index] = options[swapIndex]
    options[swapIndex] = currentOption
  }

  return {
    ...question,
    options: options.map((option) => option.text),
    correctAnswer: LETTERS[options.findIndex((option) => option.index === correctIndex)],
  }
}

function InteractiveQuestions({ questions, label }) {
  const [selectedOptions, setSelectedOptions] = useState({})
  const randomizedQuestions = useMemo(
    () => questions.map(shuffleQuestionOptions),
    [questions],
  )
  const answeredCount = randomizedQuestions.filter((question) => selectedOptions[question.id]).length
  const correctCount = randomizedQuestions.filter(
    (question) => selectedOptions[question.id] === question.correctAnswer,
  ).length
  const allAnswered = answeredCount === randomizedQuestions.length

  function chooseOption(questionId, letter) {
    setSelectedOptions((current) => current[questionId] ? current : { ...current, [questionId]: letter })
  }

  function restart() {
    setSelectedOptions({})
  }

  return (
    <section className="pdf-assessment">
      <div aria-live="polite" className="quiz-progress">
        <span>Answered {answeredCount} of {questions.length}</span>
        <span>Correct: {correctCount}</span>
      </div>
      <progress
        aria-label={`${label} completion`}
        className="textbook-quiz-progress"
        max={randomizedQuestions.length}
        value={answeredCount}
      />
      <div className="textbook-question-list">
        {randomizedQuestions.map((question, index) => {
          const selectedAnswer = selectedOptions[question.id]
          const hasAnswered = selectedAnswer !== undefined

          return (
            <article className="textbook-question-card" key={question.id}>
              {question.section && question.section !== questions[index - 1]?.section && (
                <p className="question-section-label">{question.section}</p>
              )}
              <div className="textbook-question-meta">
                <span className="exercise-badge">{question.exercise}</span>
                <span>Question {index + 1} of {questions.length}</span>
              </div>
              <h2>{question.question}</h2>
              {question.diagram && <QuestionDiagram diagram={question.diagram} />}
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
                      onClick={() => chooseOption(question.id, letter)}
                      type="button"
                    >
                      <span className="answer-letter">{letter}</span>
                      <span>{option}</span>
                    </button>
                  )
                })}
              </div>
              {hasAnswered && (
                <>
                  <p className="textbook-question-feedback" role="status">
                    {selectedAnswer === question.correctAnswer
                      ? 'Correct.'
                      : `Not quite. The correct answer is ${question.correctAnswer}.`}
                  </p>
                  <Explanation question={question} />
                </>
              )}
            </article>
          )
        })}
      </div>
      {allAnswered && (
        <section aria-label={`${label} results`} className="answer-key-section">
          <div className="quiz-result">
            <p className="eyebrow">Assessment complete</p>
            <h2>You scored {correctCount} out of {questions.length}</h2>
            <button className="primary-button" onClick={restart} type="button">Try again</button>
          </div>
          <details className="answer-key">
            <summary>Reveal Answer Key &amp; Step-by-Step Explanations</summary>
            <ol>
              {randomizedQuestions.map((question) => (
                <li key={`${question.id}-answer`}>
                  <strong>{question.exercise}: {question.correctAnswer}</strong>
                  <Explanation question={question} />
                </li>
              ))}
            </ol>
          </details>
        </section>
      )}
    </section>
  )
}

function QuizInstructions({ pages, questionCount }) {
  const source = pages
    .join('\n')
    .match(/Source:\s*([\s\S]*?)(?=Instructions:|ASSESSMENT INSTRUCTIONS|$)/i)?.[1]
    ?.replace(/\s+/g, ' ')
    .trim()

  return (
    <aside className="lesson-callout lesson-definition quiz-instructions">
      <h2>Instructions</h2>
      <p>
        Select the single best option (A, B, C, or D) for each of the {questionCount} questions.
        The correct answer and step-by-step explanation appear as soon as you answer.
      </p>
      {source && (
        <p>
          <strong>Source:</strong> {source}
        </p>
      )}
    </aside>
  )
}

export default function Track1PdfView({ content, contentId, selectedItemTitle }) {
  const [heading, subtitle] = content.heading.split(/\s*[\u2022\u00b7]\s*/, 2)
  const questions = content.questions.length ? content.questions : content.practiceQuestions
  const isQuiz = content.kind !== 'lesson'
  const isUnitQuiz = ['M_T1_2_Q1', 'M_T1_3_Q1', 'M_T1_4_Q1'].includes(contentId)
  const roadmap = contentId.startsWith('M_T1_2')
    ? ['Natural numbers & integers', 'Rational & irrational numbers', 'Real-number properties & operations']
    : contentId.startsWith('M_T1_3')
      ? ['Linear equations', 'Systems of linear equations', 'Non-linear equations', 'Equation applications']
      : contentId.startsWith('M_T1_4')
        ? ['Linear inequalities', 'Absolute-value inequalities', 'Quadratic inequalities']
        : ['Sets & set descriptions', 'Set operations', 'Real-life applications']
  const displayHeading = heading || selectedItemTitle
  const displaySubtitle = subtitle || content.subtitle || (
    content.kind === 'test' ? 'Cumulative Assessment' : isQuiz ? 'Textbook Assessment' : ''
  )

  return (
    <article className={`sets-lesson track1-pdf-view${isQuiz ? ' textbook-quiz' : ''}`}>
      <header className="lesson-banner">
        <span className="lesson-track-tag">{content.track}</span>
        <h1>{displayHeading}</h1>
        <p>{displaySubtitle}</p>
        <span className="lesson-curriculum">
          KALAB Academy · Unified Mathematics Curriculum · Grade 9 Textbook Edition
        </span>
      </header>

      {content.kind !== 'test' && (
        <a className="offline-download" href={`/pdfs/${content.filename}`} target="_blank" rel="noreferrer">
          View / Download PDF
        </a>
      )}

      <div className="lesson-body pdf-lesson-body">
        {!isQuiz && (
          <aside className="lesson-roadmap">
            <p className="lesson-part-label">Unit Overview</p>
            <h2>Curriculum Roadmap</h2>
            <div className="lesson-roadmap-grid">
              {roadmap.map((part, index) => (
                <section key={part}>
                  <strong>Part {index + 1}</strong>
                  <p>{part}</p>
                </section>
              ))}
            </div>
          </aside>
        )}
        {isUnitQuiz ? (
          <QuizInstructions pages={content.pages} questionCount={questions.length} />
        ) : (
          content.pages.map((page, index) => (
            <PdfText
              contentId={contentId}
              key={`source-page-${index}`}
              pageIndex={index}
              text={page}
            />
          ))
        )}
        {content.practiceIntro && (
          <aside className="lesson-callout lesson-definition">
            <h2>Unified Practice Check</h2>
            <p>{content.practiceIntro.replace(/^Practice Check:[^\n]*\n?/, '').replace(/\s+/g, ' ')}</p>
          </aside>
        )}
        {questions.length > 0 && (
          <InteractiveQuestions
            key={`${content.filename}-${questions.length}`}
            label={content.kind === 'lesson' ? 'Practice check' : 'Quiz'}
            questions={questions}
          />
        )}
        {content.inlineAnswers.map((answers, index) => (
          <details className="answer-key" key={`inline-answers-${index}`}>
            <summary>Reveal Unified Practice Check Answers</summary>
            <p>{answers.replace(/\s+/g, ' ')}</p>
          </details>
        ))}
      </div>
    </article>
  )
}
