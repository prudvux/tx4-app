import { useId } from 'react'

export type TestType = 'tensile' | 'compression' | 'flexure'

/** One measured point. Any units: the graph scales to the largest values. */
export type CurvePoint = { strain: number; stress: number }

// Figma's arrow, pointing up, 10.46 x 37.2 with its tip at the top.
const ARROW =
  'M5.23123 0.710382H4.52085V37.201H5.23123H5.94161V0.710382H5.23123ZM5.73355 0.208066C5.45612 -0.0693554 5.00633 -0.0693554 4.72891 0.208066L0.208066 4.72891C-0.0693555 5.00633 -0.0693555 5.45612 0.208066 5.73354C0.485488 6.01097 0.935277 6.01097 1.2127 5.73354L5.23123 1.71501L9.24976 5.73354C9.52718 6.01097 9.97697 6.01097 10.2544 5.73354C10.5318 5.45612 10.5318 5.00633 10.2544 4.72891L5.73355 0.208066Z'

function Arrow({ tip, to }: { tip: number; to: 'up' | 'down' }) {
  const flip = to === 'up' ? '' : ' scale(1 -1)'
  return (
    <path
      className="test-card__arrow"
      d={ARROW}
      transform={`translate(131.77 ${tip})${flip}`}
    />
  )
}

/** Large drawing, in the media's 274 x 182.67 box, centred on x = 137. */
function LargeSpecimen({ testType }: { testType: TestType }) {
  if (testType === 'compression') {
    return (
      <>
        <Arrow tip={44.5} to="down" />
        <Arrow tip={137.3} to="up" />
        <rect
          className="test-card__specimen"
          x="108.35"
          y="62.3"
          width="57.3"
          height="57.2"
          rx="2.8"
        />
        <rect
          className="test-card__grip"
          x="78.5"
          y="47"
          width="117"
          height="12.7"
          rx="2.8"
        />
        <rect
          className="test-card__grip"
          x="78.5"
          y="122"
          width="117"
          height="12.7"
          rx="2.8"
        />
      </>
    )
  }
  if (testType === 'flexure') {
    // Not drawn in Figma: three-point bending in the same style.
    return (
      <>
        <Arrow tip={55} to="down" />
        <path className="test-card__grip" d="M123 58H151V70Q137 90 123 70Z" />
        <rect
          className="test-card__specimen"
          x="62"
          y="83"
          width="150"
          height="24"
          rx="2.8"
        />
        <circle className="test-card__grip" cx="84" cy="119" r="12" />
        <circle className="test-card__grip" cx="190" cy="119" r="12" />
      </>
    )
  }
  return (
    <>
      <Arrow tip={10} to="up" />
      <Arrow tip={173} to="down" />
      <path
        className="test-card__specimen"
        transform="translate(126.05 60.5)"
        d="M0 0H21.8927C21.8927 17.3524 15.3249 23.1366 15.3249 30.8488C15.3249 38.561 21.8927 44.3451 21.8927 61.6976H0C0 44.3451 6.56781 38.561 6.56781 30.8488C6.56781 23.1366 0 17.3524 0 0Z"
      />
      <rect
        className="test-card__grip"
        x="100.5"
        y="48"
        width="73"
        height="12.7"
        rx="2.8"
      />
      <rect
        className="test-card__grip"
        x="100.5"
        y="121.7"
        width="73"
        height="12.7"
        rx="2.8"
      />
    </>
  )
}

/** Small drawing for the inset on a series card, in a 30 x 67 box. */
function SmallSpecimen({ testType }: { testType: TestType }) {
  const push = testType !== 'tensile'
  // Figma's two thin arrows; compression and flexure turn them inwards.
  const top = 'M15 0.3V13.7M13.3 2L15 0.3L16.7 2'
  const topIn = 'M15 0.3V13.7M13.3 12L15 13.7L16.7 12'
  const bottom = 'M15 66.7V53.3M13.3 65L15 66.7L16.7 65'
  const bottomIn = 'M15 66.7V53.3M13.3 55L15 53.3L16.7 55'
  return (
    <>
      <path className="test-card__inset-arrow" d={push ? topIn : top} />
      {testType !== 'flexure' && (
        <path className="test-card__inset-arrow" d={push ? bottomIn : bottom} />
      )}
      {testType === 'tensile' && (
        <>
          <path
            className="test-card__specimen"
            d="M10.98 22.21H19.02C19.02 28.59 16.61 30.72 16.61 33.55C16.61 36.39 19.02 38.51 19.02 44.89H10.98C10.98 38.51 13.39 36.39 13.39 33.55C13.39 30.72 10.98 28.59 10.98 22.21Z"
          />
          <rect
            className="test-card__grip"
            y="15.95"
            width="30"
            height="5.12"
            rx="1.04"
          />
          <rect
            className="test-card__grip"
            y="45.95"
            width="30"
            height="5.12"
            rx="1.04"
          />
        </>
      )}
      {testType === 'compression' && (
        <>
          <rect
            className="test-card__specimen"
            x="7.5"
            y="22"
            width="15"
            height="23"
            rx="1"
          />
          <rect
            className="test-card__grip"
            y="15.95"
            width="30"
            height="5.12"
            rx="1.04"
          />
          <rect
            className="test-card__grip"
            y="45.95"
            width="30"
            height="5.12"
            rx="1.04"
          />
        </>
      )}
      {testType === 'flexure' && (
        <>
          <path className="test-card__grip" d="M11 17H19V25Q15 32 11 25Z" />
          <rect
            className="test-card__specimen"
            y="32"
            width="30"
            height="7"
            rx="1"
          />
          <circle className="test-card__grip" cx="5" cy="43" r="4" />
          <circle className="test-card__grip" cx="25" cy="43" r="4" />
        </>
      )}
    </>
  )
}

export function SpecimenDrawing({ testType }: { testType: TestType }) {
  return (
    <svg
      className="test-card__art"
      viewBox="0 0 274 182.67"
      role="img"
      aria-label={`Specimen, ${testType} test`}
    >
      <LargeSpecimen testType={testType} />
    </svg>
  )
}

// The graph's plot area inside the 274 x 182.67 box.
const LEFT = 22
const RIGHT = 242
const BASE = 167
// Below the inset, so a curve that ends at its peak stays clear of it.
const PEAK = 94

// Typical shapes, shown when there is no measured curve. Tensile is Figma's.
const TYPICAL: Record<TestType, string> = {
  tensile:
    'M22 167C31.9 151.35 52.3 119.21 54.65 115.86C57.58 111.66 61.98 113.06 63.45 113.34C64.92 113.62 68.95 115.02 73.72 111.11C78.49 107.19 91.15 99.83 104.17 96.34C117.18 92.85 133.16 90.63 154.73 91.42C176.29 92.21 195.62 95.07 204.92 96.34C212.35 97.35 231.43 100.94 242.09 103',
  compression: 'M22 167C40 146 56 137 92 134C142 129 196 123 242 97',
  flexure: 'M22 167C62 120 106 89 152 89C192 89 222 104 242 124',
}

function toPath(curve: readonly CurvePoint[]) {
  const points = curve.filter(
    (p) => Number.isFinite(p.strain) && Number.isFinite(p.stress),
  )
  if (points.length < 2) return ''
  const maxStrain = Math.max(...points.map((p) => p.strain)) || 1
  const maxStress = Math.max(...points.map((p) => p.stress)) || 1
  const clamp = (n: number) => Math.min(1, Math.max(0, n))
  return points
    .map((p, i) => {
      const x = LEFT + clamp(p.strain / maxStrain) * (RIGHT - LEFT)
      const y = BASE - clamp(p.stress / maxStress) * (BASE - PEAK)
      return `${i ? 'L' : 'M'}${+x.toFixed(2)} ${+y.toFixed(2)}`
    })
    .join('')
}

/** Closes a line down to the strain axis, under its first and last points. */
function toArea(line: string) {
  const numbers = line.match(/-?\d+(\.\d+)?/g)!
  const first = numbers[0]
  const last = numbers[numbers.length - 2]
  return `${line}L${last} ${BASE}L${first} ${BASE}Z`
}

export function StressStrainGraph({
  testType,
  curve,
}: {
  testType: TestType
  curve?: readonly CurvePoint[]
}) {
  const gradient = useId()
  const line = curve ? toPath(curve) : TYPICAL[testType]
  return (
    <svg
      className="test-card__art"
      viewBox="0 0 274 182.67"
      role="img"
      aria-label={`Stress–strain graph, ${testType} test`}
    >
      <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
        <stop className="test-card__stop-top" />
        <stop className="test-card__stop-bottom" offset="1" />
      </linearGradient>
      {line && (
        <>
          <path d={toArea(line)} fill={`url(#${gradient})`} />
          <path className="test-card__curve" d={line} />
        </>
      )}
      {/* Figma's axes. */}
      <path
        className="test-card__axes"
        transform="translate(16.87 37.3)"
        d="M5.12563 129.701H4.42959V130.397H5.12563V129.701ZM5.12563 0.696043H4.42959V129.701H5.12563H5.82168V0.696043H5.12563ZM5.12563 129.701V130.397H235.018V129.701V129.005H5.12563V129.701ZM5.61781 0.203866C5.34599 -0.0679554 4.90528 -0.0679554 4.63346 0.203866L0.203866 4.63346C-0.0679555 4.90528 -0.0679555 5.34599 0.203866 5.61781C0.475688 5.88963 0.916399 5.88963 1.18822 5.61781L5.12563 1.6804L9.06305 5.61781C9.33487 5.88963 9.77558 5.88963 10.0474 5.61781C10.3192 5.34599 10.3192 4.90528 10.0474 4.63346L5.61781 0.203866ZM235.51 130.193C235.782 129.921 235.782 129.48 235.51 129.208L231.081 124.779C230.809 124.507 230.368 124.507 230.097 124.779C229.825 125.051 229.825 125.491 230.097 125.763L234.034 129.701L230.097 133.638C229.825 133.91 229.825 134.351 230.097 134.622C230.368 134.894 230.809 134.894 231.081 134.622L235.51 130.193Z"
      />
    </svg>
  )
}

export function SpecimenInset({ testType }: { testType: TestType }) {
  return (
    <span className="test-card__inset" aria-hidden="true">
      <svg viewBox="0 0 30 67" width="30" height="67">
        <SmallSpecimen testType={testType} />
      </svg>
    </span>
  )
}

export function SeriesBadge() {
  // Three cubes: a top face and two sides each.
  const cubes = [
    [12, 4],
    [8, 10.5],
    [16, 10.5],
  ]
  return (
    <svg
      className="test-card__badge"
      viewBox="0 0 24 24"
      role="img"
      aria-label="Test series"
    >
      <rect width="24" height="24" rx="6" fill="var(--colour-blue-100)" />
      {cubes.map(([x, y]) => (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
          <path d="M0 0L4 2.2L0 4.4L-4 2.2Z" fill="var(--colour-blue-300)" />
          <path d="M-4 2.2L0 4.4V8.6L-4 6.4Z" fill="var(--colour-blue-500)" />
          <path d="M0 4.4L4 2.2V6.4L0 8.6Z" fill="var(--colour-blue-600)" />
        </g>
      ))}
    </svg>
  )
}

/** The toolbox: purple for your own programs, red and black for ZwickRoell. */
export function ProgramBadge({ source }: { source: 'user' | 'zwickroell' }) {
  return (
    <svg
      className={`test-card__badge test-card__badge--${source}`}
      viewBox="0 0 24 24"
      role="img"
      aria-label={
        source === 'zwickroell' ? 'ZwickRoell test program' : 'Test program'
      }
    >
      <rect className="test-card__badge-bg" width="24" height="24" rx="6" />
      <path
        className="test-card__badge-handle"
        d="M8.5 7V6Q8.5 4.5 10 4.5H14Q15.5 4.5 15.5 6V7"
      />
      <path
        className="test-card__badge-lid"
        d="M4 12.3V8Q4 6 6 6H18Q20 6 20 8V12.3Z"
      />
      <path
        className="test-card__badge-box"
        d="M4 12.3H20V16.6Q20 18.6 18 18.6H6Q4 18.6 4 16.6Z"
      />
      <rect x="9" y="11" width="6" height="3" rx="1" fill="white" />
    </svg>
  )
}
