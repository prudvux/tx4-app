import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { Count, formatCount, toneFor } from '@/components/Count'

describe('formatCount', () => {
  test.each([
    [0, '0%'],
    [1, '01%'],
    [9, '09%'],
    [10, '10%'],
    [99, '99%'],
    [100, '100%'],
    [-5, '0%'],
    [250, '100%'],
    [25.6, '26%'],
    [Number.NaN, '0%'],
  ])('%s shows as %s', (value, text) => {
    expect(formatCount(value)).toBe(text)
  })
})

describe('toneFor', () => {
  test.each([
    [0, 'light'],
    [25, 'light'],
    [26, 'dark'],
    [60, 'dark'],
    [90, 'dark'],
    [91, 'light'],
    [100, 'light'],
  ])('%s is %s', (value, tone) => {
    expect(toneFor(value)).toBe(tone)
  })
})

describe('Count', () => {
  test('shows the value with a percent sign', () => {
    render(<Count value={7} />)
    expect(screen.getByText('07%')).toBeTruthy()
  })

  test('is a meter with a name and a value', () => {
    render(<Count value={42} aria-label="Test progress" />)
    const meter = screen.getByRole('meter', { name: 'Test progress' })
    expect(meter.getAttribute('aria-valuenow')).toBe('42')
    expect(meter.getAttribute('aria-valuetext')).toBe('42%')
    expect(meter.getAttribute('aria-valuemin')).toBe('0')
    expect(meter.getAttribute('aria-valuemax')).toBe('100')
  })

  test('is named Progress by default', () => {
    render(<Count value={1} />)
    expect(screen.getByRole('meter', { name: 'Progress' })).toBeTruthy()
  })

  test('picks the tone from the value', () => {
    const { rerender } = render(<Count value={10} />)
    expect(screen.getByRole('meter').className).toContain('count--light')
    rerender(<Count value={50} />)
    expect(screen.getByRole('meter').className).toContain('count--dark')
    rerender(<Count value={95} />)
    expect(screen.getByRole('meter').className).toContain('count--light')
  })

  test('tone overrides the value', () => {
    render(<Count value={50} tone="light" />)
    expect(screen.getByRole('meter').className).toContain('count--light')
  })

  test('passes className and other props through', () => {
    render(<Count value={1} className="extra" data-testid="c" />)
    expect(screen.getByTestId('c').className).toContain('extra')
  })
})

describe('Count animate', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  test('counts up one step at a time', () => {
    render(<Count value={3} animate stepMs={75} />)
    expect(screen.getByText('0%')).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(75)
    })
    expect(screen.getByText('01%')).toBeTruthy()
    for (let i = 0; i < 2; i++)
      act(() => {
        vi.advanceTimersByTime(75)
      })
    expect(screen.getByText('03%')).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.getByText('03%')).toBeTruthy()
  })

  test('jumps straight down to a lower value', () => {
    const { rerender } = render(<Count value={5} animate stepMs={10} />)
    for (let i = 0; i < 5; i++)
      act(() => {
        vi.advanceTimersByTime(10)
      })
    expect(screen.getByText('05%')).toBeTruthy()
    rerender(<Count value={2} animate stepMs={10} />)
    expect(screen.getByText('02%')).toBeTruthy()
  })

  test('the meter value is the target while counting', () => {
    render(<Count value={80} animate />)
    expect(screen.getByRole('meter').getAttribute('aria-valuenow')).toBe('80')
  })

  test('jumps to the value with reduced motion', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('reduce'),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }))
    render(<Count value={40} animate />)
    expect(screen.getByText('40%')).toBeTruthy()
    vi.unstubAllGlobals()
  })
})
