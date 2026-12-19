import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, test, vi } from 'vitest'

// jsdom has no canvas, so Chart.js is replaced by a recorder.
const created = vi.hoisted(() => ({ configs: [] as any[], destroyed: 0 }))
vi.mock('chart.js', () => {
  class FakeChart {
    static register() {}
    constructor(_el: unknown, config: unknown) {
      created.configs.push(config)
    }
    destroy() {
      created.destroyed++
    }
  }
  const stub = class {}
  return {
    Chart: FakeChart,
    BarController: stub,
    BarElement: stub,
    BubbleController: stub,
    CategoryScale: stub,
    LinearScale: stub,
    LineController: stub,
    LineElement: stub,
    PointElement: stub,
    ArcElement: stub,
    PolarAreaController: stub,
    RadialLinearScale: stub,
    Tooltip: stub,
  }
})

import { Chart } from '@/components/Chart'
import {
  bubbleScale,
  buildBarConfig,
  buildBubbleConfig,
  buildLineConfig,
  buildPolarConfig,
  lineShape,
  resolveColour,
  seriesColour,
  sideLabelWidth,
} from './chartConfig'

const labels = ['Jan', 'Feb', 'Mar']
const datasets = [
  { label: 'Dataset 1', data: [400, 220, 1000] },
  { label: 'Dataset 2', data: [430, 820, 140] },
]

beforeEach(() => {
  created.configs.length = 0
  created.destroyed = 0
})

describe('Chart', () => {
  test('shows the title, the subtitle and a legend', () => {
    render(
      <Chart
        title="Headline"
        subtitle="Subhead"
        labels={labels}
        datasets={datasets}
      />,
    )
    expect(
      screen.getByRole('heading', { level: 3, name: 'Headline' }),
    ).toBeTruthy()
    expect(screen.getByText('Subhead')).toBeTruthy()
    const legend = screen.getByRole('list', { name: 'Legend' })
    expect(legend.textContent).toContain('Dataset 1')
    expect(legend.textContent).toContain('Dataset 2')
  })

  test('headingLevel changes the heading', () => {
    render(
      <Chart title="T" headingLevel={2} labels={labels} datasets={datasets} />,
    )
    expect(screen.getByRole('heading', { level: 2 })).toBeTruthy()
  })

  test.each(['m', 'l', 'xl'] as const)('size %s is applied', (size) => {
    render(<Chart title="T" size={size} labels={labels} datasets={datasets} />)
    expect(screen.getByRole('figure').className).toContain(`chart--${size}`)
  })

  test('is size L and a bar chart by default', () => {
    render(<Chart title="T" labels={labels} datasets={datasets} />)
    const cls = screen.getByRole('figure').className
    expect(cls).toContain('chart--l')
    expect(cls).toContain('chart--bar')
  })

  test('the canvas is an image with a name, and the numbers are in a table', () => {
    render(
      <Chart
        title="Sales"
        subtitle="2026"
        labels={labels}
        datasets={datasets}
      />,
    )
    expect(screen.getByRole('img', { name: 'Sales. 2026' })).toBeTruthy()
    const cells = Array.from(document.querySelectorAll('canvas td')).map(
      (td) => td.textContent,
    )
    expect(cells).toContain('1,000')
    expect(cells).toContain('820')
  })

  test('draws a chart once and destroys it on unmount', () => {
    const { unmount } = render(
      <Chart title="T" labels={labels} datasets={datasets} />,
    )
    expect(created.configs).toHaveLength(1)
    expect(created.configs[0].type).toBe('bar')
    unmount()
    expect(created.destroyed).toBe(1)
  })

  test.each([
    ['loading', 'Loading...'],
    ['error', 'Something went wrong'],
    ['empty', 'No Results found'],
    ['zero', 'No data has been created yet'],
  ] as const)(
    'state %s shows the state component and no chart',
    (state, text) => {
      render(
        <Chart
          title="T"
          subtitle="S"
          state={state}
          labels={labels}
          datasets={datasets}
        />,
      )
      expect(screen.getByText(text)).toBeTruthy()
      expect(created.configs).toHaveLength(0)
      expect(screen.queryByRole('img', { name: /T/ })).toBeNull()
      expect(screen.queryByRole('list', { name: 'Legend' })).toBeNull()
      // The container, title and subtitle stay, as the design asks.
      expect(screen.getByRole('heading', { name: 'T' })).toBeTruthy()
      expect(screen.getByText('S')).toBeTruthy()
    },
  )

  test('stateContent replaces the state component', () => {
    render(
      <Chart
        title="T"
        state="error"
        stateContent={<p>Custom</p>}
        labels={labels}
        datasets={datasets}
      />,
    )
    expect(screen.getByText('Custom')).toBeTruthy()
  })

  test('loading is marked busy', () => {
    render(
      <Chart title="T" state="loading" labels={labels} datasets={datasets} />,
    )
    expect(screen.getByRole('figure').getAttribute('aria-busy')).toBe('true')
  })

  test('the action button is only there when onAction is given', () => {
    const onAction = vi.fn()
    const { rerender } = render(
      <Chart title="Sales" labels={labels} datasets={datasets} />,
    )
    expect(screen.queryByRole('button')).toBeNull()
    rerender(
      <Chart
        title="Sales"
        labels={labels}
        datasets={datasets}
        onAction={onAction}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Open Sales' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  test('actionLabel names the button', () => {
    render(
      <Chart
        title="T"
        labels={labels}
        datasets={datasets}
        onAction={() => {}}
        actionLabel="Details"
      />,
    )
    expect(screen.getByRole('button', { name: 'Details' })).toBeTruthy()
  })

  test('passes className and other props through', () => {
    render(
      <Chart
        title="T"
        labels={labels}
        datasets={datasets}
        className="x"
        data-testid="c"
      />,
    )
    expect(screen.getByTestId('c').className).toContain('x')
  })
})

describe('chart configuration', () => {
  const base = {
    labels,
    datasets,
    size: 'l' as const,
    format: (n: number) => n.toLocaleString('en-US'),
    colours: {
      grid: '#c8ccd0',
      text: '#474747',
      tooltip: '#000',
      tooltipText: '#fff',
    },
    fontFamily: 'Segoe UI',
  }

  test('series take the design colours in order, then the palette', () => {
    expect(seriesColour(datasets[0], 0)).toBe('var(--colour-fuchsia-300)')
    expect(seriesColour(datasets[1], 1)).toBe('var(--colour-blue-400)')
    expect(seriesColour({ label: 'x', data: [], colour: 'red' }, 0)).toBe('red')
  })

  test('has no built-in legend and starts the axis at zero', () => {
    const config = buildBarConfig(base)
    expect(config.options?.plugins?.legend?.display).toBe(false)
    expect((config.options!.scales!.y as any).beginAtZero).toBe(true)
  })

  test('axis text: regular in M, semibold in L, 18px in XL', () => {
    const font = (size: 'm' | 'l' | 'xl') =>
      (buildBarConfig({ ...base, size }).options!.scales!.x as any).ticks.font
    expect(font('m')).toMatchObject({ size: 14, weight: 400 })
    expect(font('l')).toMatchObject({ size: 14, weight: 600 })
    expect(font('xl')).toMatchObject({ size: 18, weight: 600 })
  })

  test('axis limits and step are passed on', () => {
    const y: any = buildBarConfig({
      ...base,
      yAxis: { min: 0, max: 1000, step: 100 },
    }).options?.scales?.y
    expect(y.max).toBe(1000)
    expect(y.ticks.stepSize).toBe(100)
  })

  test('tick labels use the formatter', () => {
    const y: any = buildBarConfig(base).options!.scales!.y
    expect(y.ticks.callback(1000)).toBe('1,000')
  })

  test('resolveColour reads a token, and leaves plain colours alone', () => {
    document.documentElement.style.setProperty('--zz-test', '#123456')
    expect(resolveColour('var(--zz-test)')).toBe('#123456')
    expect(resolveColour('var(--zz-missing, #abcdef)')).toBe('#abcdef')
    expect(resolveColour('#ff0000')).toBe('#ff0000')
    document.documentElement.style.removeProperty('--zz-test')
  })
})

describe('horizontal bar chart', () => {
  const base = {
    type: 'horizontal-bar' as const,
    labels,
    datasets,
    size: 'l' as const,
    format: (n: number) => n.toLocaleString('en-US'),
    colours: {
      grid: '#c8ccd0',
      text: '#474747',
      tooltip: '#000',
      tooltipText: '#fff',
    },
    fontFamily: 'Segoe UI',
  }

  test('the type is applied and the chart is drawn sideways', () => {
    render(
      <Chart
        type="horizontal-bar"
        title="T"
        labels={labels}
        datasets={datasets}
      />,
    )
    expect(screen.getByRole('figure').className).toContain(
      'chart--horizontal-bar',
    )
    expect(created.configs[0].options.indexAxis).toBe('y')
  })

  test('the vertical chart keeps the x axis for groups', () => {
    render(<Chart title="T" labels={labels} datasets={datasets} />)
    expect(created.configs[0].options.indexAxis).toBe('x')
  })

  test('uses the horizontal design colours, orange then green', () => {
    expect(seriesColour(datasets[0], 0, 'horizontal-bar')).toBe(
      'var(--colour-orange-300)',
    )
    expect(seriesColour(datasets[1], 1, 'horizontal-bar')).toBe(
      'var(--colour-green-300)',
    )
    render(
      <Chart
        type="horizontal-bar"
        title="T"
        labels={labels}
        datasets={datasets}
      />,
    )
    const swatches = document.querySelectorAll<HTMLElement>('.chart__swatch')
    expect(swatches[0].style.background).toContain('orange-300')
  })

  test('group names sit in a fixed column, values run along the bottom', () => {
    const scales: any = buildBarConfig(base).options!.scales
    const scale = { width: 0 }
    scales.y.afterFit(scale)
    expect(scale.width).toBe(sideLabelWidth.l)
    expect(scales.x.ticks.callback(-1000)).toBe('-1,000')
  })

  test('the value axis limits and step are passed on', () => {
    const x: any = buildBarConfig({
      ...base,
      yAxis: { min: -1000, max: 1000, step: 200 },
    }).options!.scales!.x
    expect(x.min).toBe(-1000)
    expect(x.max).toBe(1000)
    expect(x.ticks.stepSize).toBe(200)
  })

  test('the label column is wider in XL', () => {
    expect(sideLabelWidth.xl).toBeGreaterThan(sideLabelWidth.l)
  })
})

describe('line chart', () => {
  const base = {
    type: 'line' as const,
    labels,
    datasets,
    size: 'l' as const,
    format: (n: number) => n.toLocaleString('en-US'),
    colours: {
      grid: '#c8ccd0',
      text: '#474747',
      tooltip: '#000',
      tooltipText: '#fff',
    },
    fontFamily: 'Segoe UI',
  }

  test('the type is applied and a line chart is drawn', () => {
    render(<Chart type="line" title="T" labels={labels} datasets={datasets} />)
    expect(screen.getByRole('figure').className).toContain('chart--line')
    expect(created.configs[0].type).toBe('line')
  })

  test('series are red then blue, as designed', () => {
    expect(seriesColour(datasets[0], 0, 'line')).toBe('var(--colour-red-400)')
    expect(seriesColour(datasets[1], 1, 'line')).toBe('var(--colour-blue-400)')
    render(<Chart type="line" title="T" labels={labels} datasets={datasets} />)
    expect(
      document.querySelectorAll<HTMLElement>('.chart__swatch')[0].style
        .background,
    ).toContain('red-400')
  })

  test('dots are 13px in L and 7px in M, with straight lines', () => {
    const l: any = buildLineConfig(base)
    expect(l.data.datasets[0].pointRadius).toBe(6.5)
    expect(l.data.datasets[0].tension).toBe(0)
    const m: any = buildLineConfig({ ...base, size: 'm' })
    expect(m.data.datasets[0].pointRadius).toBe(lineShape.m.dot)
    expect(lineShape.m.dot * 2).toBe(7)
  })

  test('grid lines run through the points and the axis can go below zero', () => {
    const config: any = buildLineConfig({
      ...base,
      yAxis: { min: -1000, max: 1000, step: 200 },
    })
    expect(config.options.scales.x.grid.offset).toBe(false)
    expect(config.options.scales.y.min).toBe(-1000)
    expect(config.options.scales.y.beginAtZero).toBeUndefined()
  })

  test('M thins out the value labels, L shows every step', () => {
    const skip = (size: 'm' | 'l') =>
      (
        buildLineConfig({ ...base, size, yAxis: { step: 200 } }).options!
          .scales!.y as any
      ).ticks.autoSkip
    expect(skip('m')).toBe(true)
    expect(skip('l')).toBe(false)
  })

  test('the value column is wide enough for negative numbers', () => {
    const y: any = buildLineConfig(base).options!.scales!.y
    const scale = { width: 0 }
    y.afterFit(scale)
    expect(scale.width).toBeGreaterThan(42)
  })

  test('hovering shows every series at that point', () => {
    const config: any = buildLineConfig(base)
    expect(config.options.interaction).toMatchObject({
      mode: 'index',
      intersect: false,
    })
  })
})

describe('polar area chart', () => {
  const slices = [
    'Dataset 1',
    'Dataset 2',
    'Dataset 3',
    'Dataset 4',
    'Dataset 5',
    'Dataset 6',
  ]
  const one = [{ label: 'Values', data: [12, 20, 4, 6, 3, 5] }]
  const base = {
    type: 'polar-area' as const,
    labels: slices,
    datasets: one,
    size: 'l' as const,
    format: (n: number) => n.toLocaleString('en-US'),
    colours: {
      grid: '#c8ccd0',
      text: '#474747',
      tooltip: '#000',
      tooltipText: '#fff',
    },
    fontFamily: 'Segoe UI',
    yAxis: { min: 0, max: 20, step: 2 },
  }

  test('the type is applied and a polar area chart is drawn', () => {
    render(<Chart type="polar-area" title="T" labels={slices} datasets={one} />)
    expect(screen.getByRole('figure').className).toContain('chart--polar-area')
    expect(created.configs[0].type).toBe('polarArea')
  })

  test('the legend has one entry per slice, with the slice colours', () => {
    render(<Chart type="polar-area" title="T" labels={slices} datasets={one} />)
    const items = screen
      .getByRole('list', { name: 'Legend' })
      .querySelectorAll('li')
    expect(items).toHaveLength(6)
    expect(items[0].textContent).toBe('Dataset 1')
    const swatches = document.querySelectorAll<HTMLElement>('.chart__swatch')
    expect(swatches[0].style.background).toContain('red-200')
    expect(swatches[1].style.background).toContain('orange-200')
    expect(swatches[2].style.background).toContain('emerald-300')
    expect(swatches[3].style.background).toContain('cyan-200')
    expect(swatches[4].style.background).toContain('blue-200')
    expect(swatches[5].style.background).toContain('purple-300')
  })

  test('sliceColours replace the palette in the legend and the chart', () => {
    render(
      <Chart
        type="polar-area"
        title="T"
        labels={['A', 'B']}
        datasets={[{ label: 'V', data: [1, 2] }]}
        sliceColours={['#111111', '#222222']}
      />,
    )
    expect(
      document.querySelectorAll<HTMLElement>('.chart__swatch')[1].style
        .background,
    ).toContain('rgb(34, 34, 34)')
    expect(created.configs[0].data.datasets[0].backgroundColor).toEqual([
      '#111111',
      '#222222',
    ])
  })

  test('slices are coloured one by one and the axis is round with steps of 2', () => {
    const config: any = buildPolarConfig(base)
    expect(config.data.datasets[0].data).toEqual([12, 20, 4, 6, 3, 5])
    expect(config.data.datasets[0].backgroundColor).toHaveLength(6)
    expect(config.options.scales.r).toMatchObject({ min: 0, max: 20 })
    expect(config.options.scales.r.ticks.stepSize).toBe(2)
    expect(config.options.scales.r.angleLines.display).toBe(false)
  })

  test('the ring labels skip zero, and M shows every other one', () => {
    const labelsFor = (size: 'm' | 'l') => {
      const cb = (buildPolarConfig({ ...base, size }).options!.scales!.r as any)
        .ticks.callback
      return [0, 2, 4, 6, 8, 10, 12].map((v, i) => cb(v, i))
    }
    expect(labelsFor('l')).toEqual(['', '2', '4', '6', '8', '10', '12'])
    expect(labelsFor('m')).toEqual(['', '', '4', '', '8', '', '12'])
  })

  test('the tooltip names the slice', () => {
    const config: any = buildPolarConfig(base)
    expect(
      config.options.plugins.tooltip.callbacks.label({
        label: 'Dataset 2',
        raw: 20,
      }),
    ).toBe('Dataset 2: 20')
  })

  test('the numbers are in the table for assistive technology', () => {
    render(<Chart type="polar-area" title="T" labels={slices} datasets={one} />)
    const cells = Array.from(document.querySelectorAll('canvas td')).map(
      (td) => td.textContent,
    )
    expect(cells).toEqual(['12', '20', '4', '6', '3', '5'])
  })
})

describe('Chart, bubble', () => {
  const points = [
    { label: 'Dataset 1', data: [], points: [{ x: -900, y: 540, r: 30 }] },
    { label: 'Dataset 2', data: [], points: [{ x: 880, y: 20, r: 10 }] },
  ]
  const base = {
    size: 'l' as const,
    datasets: points,
    xAxis: { min: -1000, max: 1000, step: 200 },
    yAxis: { min: 0, max: 1000, step: 100 },
    format: (v: number) => String(v),
    colours: {
      grid: '#ccc',
      text: '#444',
      tooltip: '#000',
      tooltipText: '#fff',
    },
    fontFamily: 'Segoe UI',
  }

  test('points become bubbles, one set per series', () => {
    const config: any = buildBubbleConfig(base)
    expect(config.data.datasets).toHaveLength(2)
    expect(config.data.datasets[0].data).toEqual([{ x: -900, y: 540, r: 30 }])
  })

  test('both axes use their own range and the grid shows on both', () => {
    const { x, y }: any = buildBubbleConfig(base).options!.scales
    expect(x).toMatchObject({ min: -1000, max: 1000 })
    expect(x.ticks.stepSize).toBe(200)
    expect(y).toMatchObject({ min: 0, max: 1000 })
    expect(y.ticks.stepSize).toBe(100)
    expect(x.grid.color).toBe('#ccc')
  })

  test('bubbles shrink in M and grow in XL', () => {
    const r = (size: 'm' | 'l' | 'xl') =>
      (buildBubbleConfig({ ...base, size }) as any).data.datasets[0].data[0].r
    expect(r('m')).toBeCloseTo(30 * bubbleScale.m)
    expect(r('l')).toBe(30)
    expect(r('xl')).toBeCloseTo(30 * bubbleScale.xl)
  })

  test('the tooltip gives both positions', () => {
    const config: any = buildBubbleConfig(base)
    expect(
      config.options.plugins.tooltip.callbacks.label({
        dataset: { label: 'Dataset 1' },
        parsed: { x: -900, y: 540 },
      }),
    ).toBe('Dataset 1: -900, 540')
  })

  test('the legend has one entry per series and the table lists every bubble', () => {
    render(<Chart type="bubble" title="T" datasets={points} />)
    expect(screen.getByRole('list', { name: 'Legend' }).children).toHaveLength(
      2,
    )
    expect(document.querySelectorAll('canvas tbody tr')).toHaveLength(2)
    expect(created.configs.at(-1).type).toBe('bubble')
  })
})
