import {
  ArcElement,
  BarController,
  BarElement,
  BubbleController,
  CategoryScale,
  Chart as ChartJs,
  type ChartConfiguration,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  PolarAreaController,
  RadialLinearScale,
  Tooltip,
} from 'chart.js'
import { useEffect, useRef, type ComponentProps, type ReactNode } from 'react'
import { Button } from '@/components/Button'
import { EmptyState, type EmptyStateType } from '@/components/EmptyState'
import { Icon, type IconName } from '@/components/Icon'
import {
  buildConfig,
  resolveColour,
  seriesColour,
  seriesPalettes,
  type ChartAxis,
  type ChartDataset,
  type ChartSize,
  type ChartType,
} from './chartConfig'
import './Chart.css'

ChartJs.register(
  ArcElement,
  BarController,
  BarElement,
  BubbleController,
  CategoryScale,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  PolarAreaController,
  RadialLinearScale,
  Tooltip,
)

export type ChartState = 'ready' | 'loading' | 'error' | 'empty' | 'zero'

export type ChartProps = Omit<ComponentProps<'figure'>, 'title'> & {
  /** `bar`, `horizontal-bar`, `line`, `polar-area` or `bubble`. */
  type?: ChartType
  /** M is a compact card, L a standard dashboard view, XL a detailed view. */
  size?: ChartSize
  title: string
  subtitle?: string
  headingLevel?: 2 | 3 | 4
  /** One label per group of bars, for example the months. */
  labels?: string[]
  datasets: ChartDataset[]
  yAxis?: ChartAxis
  /** Bubble only: the horizontal axis. */
  xAxis?: ChartAxis
  /** Polar area only: the colour of each slice, in the order of `labels`. */
  sliceColours?: string[]
  /** Shows numbers on the axis and in the tooltip. Default: with thousands separators. */
  formatValue?: (value: number) => string
  /** Anything other than `ready` shows the design system's state component in place of the plot. */
  state?: ChartState
  /** Replaces the state component. */
  stateContent?: ReactNode
  /** Shows the chevron button at the top right; called when it is pressed. */
  onAction?: () => void
  /** The name of that button. Default: "Open <title>". */
  actionLabel?: string
  /** The action's icon. */
  actionIcon?: IconName
  /** A heading over the legend. */
  legendTitle?: string
}

const states: Record<Exclude<ChartState, 'ready'>, EmptyStateType> = {
  loading: 'loading',
  error: 'error',
  empty: 'empty',
  zero: 'zero',
}

const noLabels: string[] = []

const iconSize = { m: 'small', l: 'medium', xl: 'large' } as const

function defaultFormat(value: number) {
  return value.toLocaleString('en-US')
}

export function Chart({
  type = 'bar',
  size = 'l',
  title,
  subtitle,
  headingLevel = 3,
  labels = noLabels,
  datasets,
  yAxis,
  xAxis,
  sliceColours,
  formatValue = defaultFormat,
  state = 'ready',
  stateContent,
  onAction,
  actionLabel,
  actionIcon = 'arrows/chevron-right',
  legendTitle,
  className,
  ...rest
}: ChartProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const figure = useRef<HTMLElement | null>(null)
  const Heading = `h${headingLevel}` as 'h3'
  const ready = state === 'ready'
  // A polar area chart has one entry per slice; the others one per series.
  const legend =
    type === 'polar-area'
      ? labels.map((label, index) => ({
          label,
          colour:
            sliceColours?.[index] ??
            seriesPalettes['polar-area'][
              index % seriesPalettes['polar-area'].length
            ],
        }))
      : datasets.map((dataset, index) => ({
          label: dataset.label,
          colour: seriesColour(dataset, index, type),
        }))

  useEffect(() => {
    const element = canvas.current
    if (!ready || !element) return
    const root = figure.current ?? undefined
    const chart = new ChartJs(
      element,
      buildConfig({
        type,
        labels,
        datasets,
        size,
        yAxis,
        xAxis,
        sliceColours,
        format: formatValue,
        fontFamily: resolveColour('var(--font-family-primary)', root),
        colours: {
          grid: resolveColour('var(--colour-neutral-300)', root),
          // The design's grey #474747 has no token.
          text: '#474747',
          tooltip: resolveColour('var(--colour-neutral-800)', root),
          tooltipText: resolveColour('var(--colour-neutral-50)', root),
        },
      }) as unknown as ChartConfiguration,
    )
    return () => chart.destroy()
  }, [
    ready,
    type,
    labels,
    datasets,
    size,
    yAxis,
    xAxis,
    sliceColours,
    formatValue,
  ])

  return (
    <figure
      {...rest}
      ref={(node) => {
        figure.current = node
      }}
      className={['chart', `chart--${type}`, `chart--${size}`, className]
        .filter(Boolean)
        .join(' ')}
      aria-busy={state === 'loading' || undefined}
    >
      <div className="chart__top">
        <figcaption className="chart__text">
          <Heading className="chart__title">{title}</Heading>
          {subtitle && <p className="chart__subtitle">{subtitle}</p>}
        </figcaption>
        {onAction && (
          <Button
            iconOnly
            severity="tertiary"
            size={size === 'm' ? 'small' : size === 'l' ? 'medium' : 'large'}
            aria-label={actionLabel ?? `Open ${title}`}
            icon={<Icon name={actionIcon} size={iconSize[size]} />}
            onClick={onAction}
          />
        )}
      </div>

      <div className="chart__plot">
        {ready ? (
          <>
            <canvas
              ref={canvas}
              role="img"
              aria-label={[title, subtitle].filter(Boolean).join('. ')}
            >
              {/* Shown where canvas is not drawn: the same numbers as a table. */}
              {type === 'bubble' ? (
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Series</th>
                      <th scope="col">X</th>
                      <th scope="col">Y</th>
                      <th scope="col">Size</th>
                    </tr>
                  </thead>
                  <tbody>
                    {datasets.flatMap((d) =>
                      (d.points ?? []).map((p, i) => (
                        <tr key={`${d.label}-${i}`}>
                          <th scope="row">{d.label}</th>
                          <td>{formatValue(p.x)}</td>
                          <td>{formatValue(p.y)}</td>
                          <td>{formatValue(p.r)}</td>
                        </tr>
                      )),
                    )}
                  </tbody>
                </table>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th scope="col"> </th>
                      {datasets.map((d) => (
                        <th key={d.label} scope="col">
                          {d.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {labels.map((label, row) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        {datasets.map((d) => (
                          <td key={d.label}>{formatValue(d.data[row] ?? 0)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </canvas>
          </>
        ) : (
          (stateContent ?? (
            <EmptyState
              type={states[state]}
              size="card"
              // The compact card has no room for the picture.
              illustration={size === 'm' ? null : undefined}
            />
          ))
        )}
      </div>

      {ready && legendTitle && (
        <p className="chart__legend-title">{legendTitle}</p>
      )}
      {ready && (
        <ul className="chart__legend" aria-label="Legend">
          {legend.map((item) => (
            <li key={item.label} className="chart__legend-item">
              <span
                className="chart__swatch"
                style={{ background: item.colour }}
              />
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </figure>
  )
}
