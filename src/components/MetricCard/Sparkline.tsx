import { useId, type ComponentProps } from 'react'

export type SparklineTone = 'success' | 'warning' | 'critical'

export type SparklineProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Values from left to right. At least two make a line. */
  values: number[]
  tone?: SparklineTone
  /** The point drawn with a ring marker. */
  highlightIndex?: number
  /** Names the picture for screen readers. */
  label?: string
}

// The design's chart is 90px high; the line sits 22px from the top and 9px
// from the bottom, the soft area runs to the bottom.
const height = 90
const top = 22
const lineHeight = 59

/** Figma's Metric Card "Chart": a trend line with a soft area and a marker. */
export function Sparkline({
  values,
  tone = 'success',
  highlightIndex,
  label = 'Trend',
  className,
  ...props
}: SparklineProps) {
  const gradient = useId()
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const last = Math.max(values.length - 1, 1)
  const x = (i: number) => (i / last) * 100
  const y = (v: number) => lineHeight - ((v - min) / span) * lineHeight
  const line = values.map((v, i) => `${x(i)},${y(v)}`).join(' ')
  const marked =
    highlightIndex !== undefined && highlightIndex >= 0
      ? values[highlightIndex]
      : undefined

  return (
    <div
      role="img"
      aria-label={label}
      {...props}
      className={['sparkline', `sparkline--${tone}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      <svg
        className="sparkline__svg"
        viewBox={`0 0 100 ${height - top}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.2" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          points={`${line} 100,${height - top} 0,${height - top}`}
          fill={`url(#${gradient})`}
        />
        <polyline
          points={line}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {marked !== undefined && (
        <span
          className="sparkline__marker"
          aria-hidden="true"
          style={{
            left: `${x(highlightIndex!)}%`,
            top: `${top + y(marked)}px`,
          }}
        />
      )}
    </div>
  )
}
