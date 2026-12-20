import { useId } from 'react'
import { GRAPH, LARGE, SMALL, TINTED_METAL } from './drawings.generated'
import {
  testTypeLabels,
  type TestCardAppearance,
  type TestType,
} from './testTypes'

/** One measured point. Any units: the graph scales to the largest values. */
export type CurvePoint = { strain: number; stress: number }

export function SpecimenDrawing({
  testType,
  appearance,
}: {
  testType: TestType
  appearance: TestCardAppearance
}) {
  const { transform, markup } =
    testType === 'metal-compression' && appearance === 'tinted'
      ? TINTED_METAL
      : LARGE[testType]
  return (
    <svg
      className="test-card__art"
      viewBox="0 0 274 182.67"
      role="img"
      aria-label={`Specimen, ${testTypeLabels[testType].toLowerCase()} test`}
    >
      {/* Our own generated markup, never user content. */}
      <g transform={transform} dangerouslySetInnerHTML={{ __html: markup }} />
    </svg>
  )
}

// The graph's plot area inside the 274 x 182.67 box.
const LEFT = 22
const RIGHT = 242
const BASE = 167
// Below the inset, so a curve that ends at its peak stays clear of it.
const PEAK = 94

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
  const typical = GRAPH[testType]
  const line = curve ? toPath(curve) : typical.line
  return (
    <svg
      className="test-card__art"
      viewBox="0 0 274 182.67"
      role="img"
      aria-label={`Stress–strain graph, ${testTypeLabels[testType].toLowerCase()} test`}
    >
      <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
        <stop className="test-card__stop-top" />
        <stop className="test-card__stop-bottom" offset="1" />
      </linearGradient>
      {curve ? (
        line && (
          <>
            <path
              className="test-card__area"
              d={toArea(line)}
              fill={`url(#${gradient})`}
            />
            <path className="test-card__curve" d={line} />
          </>
        )
      ) : (
        <g transform={typical.transform}>
          <path
            className="test-card__area"
            d={typical.area}
            fill={`url(#${gradient})`}
          />
          {/* Figma outlines most curves as filled shapes. */}
          <path
            className={
              typical.stroked
                ? 'test-card__curve'
                : 'test-card__curve test-card__curve--filled'
            }
            d={line}
          />
        </g>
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
      <svg
        viewBox="1.024 1.024 80 80"
        width="80"
        height="80"
        dangerouslySetInnerHTML={{ __html: SMALL[testType] }}
      />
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
