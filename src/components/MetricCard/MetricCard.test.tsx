import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { MetricCard, MetricTag, Sparkline } from '@/components/MetricCard'

const trend = [0, 3, 11, 32, 37, 33, 43, 48, 59, 54]

describe('MetricCard', () => {
  test('shows the title as a heading, the number and the subtext', () => {
    render(
      <MetricCard title="Machine Output" value="2,000kw" subtitle="Subtext" />,
    )
    expect(
      screen.getByRole('heading', { level: 3, name: 'Machine Output' }),
    ).toBeInTheDocument()
    expect(screen.getByText('2,000kw')).toBeInTheDocument()
    expect(screen.getByText('Subtext')).toBeInTheDocument()
  })

  test('the heading level can change', () => {
    render(<MetricCard title="T" headingLevel={2} />)
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
  })

  test.each([
    ['default', 'success'],
    ['warning', 'warning'],
    ['critical', 'critical'],
  ] as const)('type %s gives a %s tag and its own class', (type, tone) => {
    const { container } = render(
      <MetricCard type={type} title="T" tag="Status" />,
    )
    expect(container.firstElementChild).toHaveClass(`metric-card--${type}`)
    expect(screen.getByText('Status')).toHaveClass(`metric-tag--${tone}`)
  })

  test('the tag tone can be set on its own', () => {
    render(<MetricCard title="T" tag="Off" tagTone="disabled" />)
    expect(screen.getByText('Off')).toHaveClass('metric-tag--disabled')
  })

  test('the tag has an icon, so the status is not only a colour', () => {
    render(<MetricCard type="warning" title="T" tag="20% Overload" />)
    expect(
      screen.getByText('20% Overload').querySelector('svg'),
    ).toBeInTheDocument()
  })

  test('parts are left out when their props are', () => {
    const { container } = render(<MetricCard title="T" />)
    expect(container.querySelector('.metric-tag')).toBeNull()
    expect(container.querySelector('.sparkline')).toBeNull()
    expect(container.querySelector('.card__footer')).toBeNull()
    expect(screen.queryByRole('button')).toBeNull()
  })

  test('the open button is named after the title and calls onOpen', () => {
    const onOpen = vi.fn()
    render(<MetricCard title="Machine Output" onOpen={onOpen} />)
    fireEvent.click(screen.getByRole('button', { name: 'Open Machine Output' }))
    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  test('the open button name can be replaced', () => {
    render(<MetricCard title="T" onOpen={() => {}} openLabel="Details" />)
    expect(screen.getByRole('button', { name: 'Details' })).toBeInTheDocument()
  })

  test('the footer shows the metadata and a working report button', () => {
    const onClick = vi.fn()
    render(
      <MetricCard
        title="T"
        metadata="Due by 04/22"
        action={{ label: 'View report', onClick }}
      />,
    )
    expect(screen.getByText('Due by 04/22')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'View report' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  test('the trend is a named picture, only with two values or more', () => {
    const { rerender } = render(
      <MetricCard title="T" trend={trend} chartLabel="Output, last 10 days" />,
    )
    expect(
      screen.getByRole('img', { name: 'Output, last 10 days' }),
    ).toBeInTheDocument()
    rerender(<MetricCard title="T" trend={[1]} />)
    expect(screen.queryByRole('img')).toBeNull()
  })

  test('extra props and className reach the card', () => {
    const { container } = render(
      <MetricCard title="T" className="mine" data-testid="x" />,
    )
    expect(container.firstElementChild).toHaveClass('metric-card', 'mine')
    expect(screen.getByTestId('x')).toBe(container.firstElementChild)
  })
})

describe('Sparkline', () => {
  test('draws a line and an area through every value', () => {
    const { container } = render(<Sparkline values={trend} />)
    const points = container
      .querySelector('polyline')!
      .getAttribute('points')!
      .split(' ')
    expect(points).toHaveLength(trend.length)
    expect(points[0].startsWith('0,')).toBe(true)
    expect(points.at(-1)!.startsWith('100,')).toBe(true)
    expect(container.querySelector('polygon')).toBeInTheDocument()
  })

  test('the highest value is at the top of the line and the lowest at the bottom', () => {
    const { container } = render(<Sparkline values={[0, 10]} />)
    const [low, high] = container
      .querySelector('polyline')!
      .getAttribute('points')!
      .split(' ')
      .map((p) => Number(p.split(',')[1]))
    expect(high).toBe(0)
    expect(low).toBe(59)
  })

  test('a flat series does not break', () => {
    const { container } = render(<Sparkline values={[5, 5, 5]} />)
    expect(
      container.querySelector('polyline')!.getAttribute('points'),
    ).not.toMatch(/NaN/)
  })

  test('the marker sits only where asked, at that point', () => {
    const { container, rerender } = render(<Sparkline values={[0, 5, 10]} />)
    expect(container.querySelector('.sparkline__marker')).toBeNull()
    rerender(<Sparkline values={[0, 5, 10]} highlightIndex={1} />)
    expect(
      (container.querySelector('.sparkline__marker') as HTMLElement).style.left,
    ).toBe('50%')
  })

  test('the tone sets the class', () => {
    const { container } = render(<Sparkline values={[1, 2]} tone="critical" />)
    expect(container.firstElementChild).toHaveClass('sparkline--critical')
  })
})

describe('MetricTag', () => {
  test('shows its text and icon, hides the icon from screen readers', () => {
    const { container } = render(
      <MetricTag tone="critical" icon={<svg />}>
        78% since last month
      </MetricTag>,
    )
    expect(screen.getByText('78% since last month')).toHaveClass(
      'metric-tag--critical',
    )
    expect(container.querySelector('.metric-tag__icon')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
  })
})
