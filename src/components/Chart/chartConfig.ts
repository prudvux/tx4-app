import type { ChartConfiguration } from 'chart.js'

export type ChartType =
  'bar' | 'horizontal-bar' | 'line' | 'polar-area' | 'bubble'
export type ChartSize = 'm' | 'l' | 'xl'

export type ChartDataset = {
  label: string
  data: number[]
  /** Any CSS colour or `var(--token)`. Without it the series takes the next palette colour. */
  colour?: string
  /** Bubble chart only: `x` and `y` place the bubble, `r` is its radius in px at size L. */
  points?: { x: number; y: number; r: number }[]
}

export type ChartAxis = { min?: number; max?: number; step?: number }

/**
 * Series colours in order, per type. The design shows the first two of each
 * (the two types use different colours); the rest are assumed.
 */
export const seriesPalettes: Record<ChartType, string[]> = {
  bar: [
    'var(--colour-fuchsia-300)',
    'var(--colour-blue-400)',
    'var(--colour-green-400)',
    'var(--colour-orange-400)',
    'var(--colour-red-400)',
  ],
  'horizontal-bar': [
    'var(--colour-orange-300)',
    'var(--colour-green-300)',
    'var(--colour-blue-300)',
    'var(--colour-fuchsia-300)',
    'var(--colour-red-300)',
  ],
  // Polar area: one colour per slice (not per series), pale as designed.
  'polar-area': [
    'var(--colour-red-200)',
    'var(--colour-orange-200)',
    'var(--colour-emerald-300)',
    'var(--colour-cyan-200)',
    'var(--colour-blue-200)',
    'var(--colour-purple-300)',
  ],
  // Bubble: the design's legend swatches; the bubbles are a step darker (bubbleFills).
  bubble: [
    'var(--colour-green-300)',
    'var(--colour-blue-200)',
    'var(--colour-orange-200)',
    'var(--colour-purple-300)',
  ],
  line: [
    'var(--colour-red-400)',
    'var(--colour-blue-400)',
    'var(--colour-green-400)',
    'var(--colour-orange-400)',
    'var(--colour-fuchsia-400)',
  ],
}

/**
 * Line chart: the dot is 13px in L and 7px in M (design). The line width and
 * the XL dot are not specified and follow the same steps.
 */
export const lineShape: Record<ChartSize, { dot: number; width: number }> = {
  m: { dot: 3.5, width: 2 },
  l: { dot: 6.5, width: 3 },
  xl: { dot: 10, width: 4 },
}

/** Bubble fills (design): drawn a step darker than the legend swatch. */
export const bubbleFills = [
  'var(--colour-green-300)',
  'var(--colour-blue-300)',
  'var(--colour-orange-300)',
  'var(--colour-purple-400)',
]

/** Bubble radius per size, as a multiple of the radius given for L. */
export const bubbleScale: Record<ChartSize, number> = {
  m: 0.65,
  l: 1,
  xl: 1.65,
}

export function seriesColour(
  dataset: ChartDataset,
  index: number,
  type: ChartType = 'bar',
) {
  const palette = seriesPalettes[type]
  return dataset.colour ?? palette[index % palette.length]
}

/**
 * Width of the column of group names in a horizontal bar chart. The design's
 * column is 60px (L) and 80px (XL), but "February" is wider than that, so it
 * is 70px and 92px here. M is not designed.
 */
export const sideLabelWidth: Record<ChartSize, number> = {
  m: 70,
  l: 70,
  xl: 92,
}

/** Text on the axes per size: [px, weight]. M is regular, L and XL are semibold. */
export const axisText: Record<ChartSize, { size: number; weight: number }> = {
  m: { size: 14, weight: 400 },
  l: { size: 14, weight: 600 },
  xl: { size: 18, weight: 600 },
}

/** Turns `var(--token)` into the colour the canvas can use. */
export function resolveColour(value: string, root?: Element) {
  const match = /^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(value.trim())
  if (!match) return value
  const el = root ?? document.documentElement
  const resolved = getComputedStyle(el).getPropertyValue(match[1]).trim()
  return resolved || match[2] || value
}

export type BarConfigInput = {
  type?: ChartType
  labels: string[]
  datasets: ChartDataset[]
  size: ChartSize
  yAxis?: ChartAxis
  format: (value: number) => string
  colours: { grid: string; text: string; tooltip: string; tooltipText: string }
  fontFamily: string
}

export function buildBarConfig(
  input: BarConfigInput,
): ChartConfiguration<'bar'> {
  const {
    type = 'bar',
    labels,
    datasets,
    size,
    yAxis,
    format,
    colours,
    fontFamily,
  } = input
  const horizontal = type === 'horizontal-bar'
  const font = {
    family: fontFamily,
    size: axisText[size].size,
    weight: axisText[size].weight,
  }
  return {
    type: 'bar',
    data: {
      labels,
      datasets: datasets.map((dataset, index) => ({
        label: dataset.label,
        data: dataset.data,
        backgroundColor: resolveColour(seriesColour(dataset, index, type)),
        borderWidth: 0,
        // Vertical: 42px bars with 6px between them in a 120px group (size L).
        // Horizontal: two touching bars of 18px in a 53px row (size L).
        categoryPercentage: horizontal ? 0.68 : 0.75,
        barPercentage: horizontal ? 1 : 0.93,
      })),
    },
    options: {
      indexAxis: horizontal ? 'y' : 'x',
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      plugins: {
        // The legend is HTML, below the chart, as designed.
        legend: { display: false },
        tooltip: {
          backgroundColor: colours.tooltip,
          titleColor: colours.tooltipText,
          bodyColor: colours.tooltipText,
          titleFont: font,
          bodyFont: font,
          callbacks: {
            label: (item) =>
              `${item.dataset.label}: ${format(Number(item.raw))}`,
          },
        },
      },
      scales: horizontal
        ? {
            // Group names down the left, values along the bottom.
            y: {
              offset: true,
              border: { display: false },
              grid: { color: colours.grid, offset: true },
              ticks: { color: colours.text, font },
              afterFit: (scale) => {
                scale.width = sideLabelWidth[size]
              },
            },
            x: {
              min: yAxis?.min,
              max: yAxis?.max,
              border: { display: false },
              grid: { color: colours.grid },
              ticks: {
                color: colours.text,
                font,
                stepSize: yAxis?.step,
                autoSkip: yAxis?.step === undefined,
                callback: (value) => format(Number(value)),
              },
            },
          }
        : {
            x: {
              offset: true,
              border: { display: false },
              grid: { color: colours.grid, offset: true },
              ticks: { color: colours.text, font },
            },
            y: {
              beginAtZero: true,
              min: yAxis?.min,
              max: yAxis?.max,
              border: { display: false },
              grid: { color: colours.grid },
              ticks: {
                color: colours.text,
                font,
                stepSize: yAxis?.step,
                // With a set step, every step is shown, as in the design.
                autoSkip: yAxis?.step === undefined,
                callback: (value) => format(Number(value)),
              },
              afterFit: (scale) => {
                // The design's label column is 42px wide.
                scale.width = 42
              },
            },
          },
    },
  }
}

/** Points sit on the grid lines; both axes carry numbers or names as given. */
export function buildLineConfig(
  input: BarConfigInput,
): ChartConfiguration<'line'> {
  const {
    type = 'line',
    labels,
    datasets,
    size,
    yAxis,
    format,
    colours,
    fontFamily,
  } = input
  const font = {
    family: fontFamily,
    size: axisText[size].size,
    weight: axisText[size].weight,
  }
  const shape = lineShape[size]
  return {
    type: 'line',
    data: {
      labels,
      datasets: datasets.map((dataset, index) => {
        const colour = resolveColour(seriesColour(dataset, index, type))
        return {
          label: dataset.label,
          data: dataset.data,
          borderColor: colour,
          backgroundColor: colour,
          borderWidth: shape.width,
          pointRadius: shape.dot,
          pointHoverRadius: shape.dot + 2,
          pointBorderWidth: 0,
          // Straight lines between points, as designed.
          tension: 0,
        }
      }),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colours.tooltip,
          titleColor: colours.tooltipText,
          bodyColor: colours.tooltipText,
          titleFont: font,
          bodyFont: font,
          callbacks: {
            label: (item) =>
              `${item.dataset.label}: ${format(Number(item.raw))}`,
          },
        },
      },
      scales: {
        x: {
          // Space at both ends, with the grid lines through the points.
          offset: true,
          border: { display: false },
          grid: { color: colours.grid, offset: false },
          ticks: { color: colours.text, font },
        },
        y: {
          min: yAxis?.min,
          max: yAxis?.max,
          border: { display: false },
          grid: { color: colours.grid },
          ticks: {
            color: colours.text,
            font,
            stepSize: yAxis?.step,
            // M thins its labels out (the design shows every other one).
            autoSkip: size === 'm' || yAxis?.step === undefined,
            callback: (value) => format(Number(value)),
          },
          afterFit: (scale) => {
            // 42px in the design, but "-1,000" does not fit in that.
            scale.width = 52
          },
        },
      },
    },
  }
}

/**
 * Polar area: every value is a slice of equal width starting at the top and
 * going clockwise; the value sets how far the slice reaches from the centre.
 * Uses the first dataset, and `labels` name the slices.
 */
export function buildPolarConfig(
  input: BarConfigInput & { sliceColours?: string[] },
): ChartConfiguration<'polarArea'> {
  const {
    labels,
    datasets,
    size,
    yAxis,
    format,
    colours,
    fontFamily,
    sliceColours,
  } = input
  const font = {
    family: fontFamily,
    size: axisText[size].size,
    weight: axisText[size].weight,
  }
  const palette = seriesPalettes['polar-area']
  const step = yAxis?.step ?? 2
  return {
    type: 'polarArea',
    data: {
      labels,
      datasets: [
        {
          label: datasets[0]?.label ?? '',
          data: datasets[0]?.data ?? [],
          backgroundColor: labels.map((_, index) =>
            resolveColour(
              sliceColours?.[index] ?? palette[index % palette.length],
            ),
          ),
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colours.tooltip,
          titleColor: colours.tooltipText,
          bodyColor: colours.tooltipText,
          titleFont: font,
          bodyFont: font,
          callbacks: {
            label: (item) => `${item.label}: ${format(Number(item.raw))}`,
          },
        },
      },
      scales: {
        r: {
          min: yAxis?.min ?? 0,
          max: yAxis?.max,
          grid: { color: colours.grid },
          angleLines: { display: false },
          ticks: {
            color: colours.text,
            font,
            stepSize: step,
            showLabelBackdrop: false,
            // Numbers are drawn over the slices, as in the design.
            z: 1,
            // The design shows 2, 4 … 20 up the top line, and only 4, 8 … in M.
            callback: (value, index) =>
              Number(value) === 0 || (size === 'm' && index % 2 !== 0)
                ? ''
                : format(Number(value)),
          },
        },
      },
    },
  }
}

export type BubbleConfigInput = Omit<BarConfigInput, 'labels'> & {
  xAxis?: ChartAxis
}

function withAlpha(colour: string, alpha: string) {
  return /^#[0-9a-f]{6}$/i.test(colour) ? colour + alpha : colour
}

/** Bubbles on a grid of both axes; a bubble's size is its third value. */
export function buildBubbleConfig(
  input: BubbleConfigInput,
): ChartConfiguration<'bubble'> {
  const { datasets, size, xAxis, yAxis, format, colours, fontFamily } = input
  const font = {
    family: fontFamily,
    size: axisText[size].size,
    weight: axisText[size].weight,
  }
  const scale = bubbleScale[size]
  // Room for the biggest bubble to overhang the grid.
  const overhang = Math.ceil(
    Math.max(0, ...datasets.flatMap((d) => (d.points ?? []).map((p) => p.r))) *
      scale,
  )
  const axis = (a?: ChartAxis, everyOther = false) => ({
    min: a?.min,
    max: a?.max,
    border: { display: false },
    grid: { color: colours.grid },
    ticks: {
      color: colours.text,
      font,
      stepSize: a?.step,
      // M thins its labels out (the design shows every other one on x).
      autoSkip: a?.step === undefined || size === 'm',
      callback: (value: string | number, index: number) =>
        everyOther && index % 2 === 0 ? '' : format(Number(value)),
    },
  })
  return {
    type: 'bubble',
    data: {
      datasets: datasets.map((dataset, index) => {
        const fill = resolveColour(
          dataset.colour ?? bubbleFills[index % bubbleFills.length],
        )
        return {
          label: dataset.label,
          data: (dataset.points ?? []).map((p) => ({
            x: p.x,
            y: p.y,
            r: p.r * scale,
          })),
          // Slightly see-through, so overlapping bubbles stay readable.
          backgroundColor: withAlpha(fill, 'd9'),
          borderWidth: 0,
          // Bubbles on the edge overhang the grid, as in the design.
          clip: false as const,
          hoverBorderWidth: 2,
          hoverBorderColor: colours.text,
        }
      }),
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      layout: {
        padding: { top: overhang, right: overhang, bottom: overhang / 2 },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colours.tooltip,
          titleColor: colours.tooltipText,
          bodyColor: colours.tooltipText,
          titleFont: font,
          bodyFont: font,
          callbacks: {
            title: () => '',
            label: (item) =>
              `${item.dataset.label}: ${format(item.parsed.x ?? 0)}, ${format(item.parsed.y ?? 0)}`,
          },
        },
      },
      scales: {
        x: axis(xAxis, size === 'm'),
        y: {
          ...axis(yAxis),
          afterFit: (s) => {
            s.width = 52
          },
        },
      },
    },
  }
}

export function buildConfig(
  input: BarConfigInput & { sliceColours?: string[]; xAxis?: ChartAxis },
) {
  if (input.type === 'bubble') return buildBubbleConfig(input)
  if (input.type === 'line') return buildLineConfig(input)
  if (input.type === 'polar-area') return buildPolarConfig(input)
  return buildBarConfig(input)
}
