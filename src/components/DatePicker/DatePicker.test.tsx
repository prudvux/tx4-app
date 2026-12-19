import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { DatePicker } from './DatePicker'
import { addMonths, day, weekNumber, weeksOf } from './dates'

const september = day(2026, 8, 1)
const button = (name: string | RegExp) => screen.getByRole('button', { name })
const confirm = () => button('Confirm')
const selected = () =>
  document.querySelector('.date-picker__day--selected')?.textContent

describe('dates', () => {
  it('keeps to the last day of a shorter month', () => {
    expect(addMonths(day(2026, 0, 31), 1)).toEqual(day(2026, 1, 28))
    expect(addMonths(day(2028, 0, 31), 1)).toEqual(day(2028, 1, 29))
    expect(addMonths(day(2026, 0, 15), -1)).toEqual(day(2025, 11, 15))
  })

  it('covers a month with whole weeks from Sunday', () => {
    const weeks = weeksOf(september)
    expect(weeks).toHaveLength(5)
    expect(weeks[0][0]).toEqual(day(2026, 7, 30))
    expect(weeks[4][6]).toEqual(day(2026, 9, 3))
  })

  it('numbers weeks from the one holding 1 January', () => {
    expect(weekNumber(weeksOf(day(2026, 0, 1))[0])).toBe(1)
    expect(weekNumber(weeksOf(september)[0])).toBe(36)
  })
})

describe('DatePicker', () => {
  it('picks a day and reports it only on Confirm', () => {
    const onConfirm = vi.fn()
    render(<DatePicker defaultMonth={september} onConfirm={onConfirm} />)
    expect(confirm()).toBeDisabled()
    fireEvent.click(button(/September 16, 2026/))
    expect(onConfirm).not.toHaveBeenCalled()
    fireEvent.click(confirm())
    expect(onConfirm).toHaveBeenCalledWith(day(2026, 8, 16))
  })

  it('goes back to the value on Cancel and on Escape', () => {
    const onCancel = vi.fn()
    render(<DatePicker value={day(2026, 8, 3)} onCancel={onCancel} />)

    fireEvent.click(button(/September 16, 2026/))
    fireEvent.click(button('Cancel'))
    expect(selected()).toBe('3')

    fireEvent.click(button(/September 16, 2026/))
    fireEvent.keyDown(button(/September 16, 2026/), { key: 'Escape' })
    expect(selected()).toBe('3')
    expect(onCancel).toHaveBeenCalledTimes(2)
  })

  it('takes a range in either order, over two months', () => {
    const onConfirm = vi.fn()
    render(
      <DatePicker
        mode="range"
        defaultMonth={september}
        onConfirm={onConfirm}
      />,
    )
    expect(screen.getAllByRole('grid')).toHaveLength(2)
    fireEvent.click(button(/October 2, 2026/))
    expect(confirm()).toBeDisabled()
    fireEvent.click(button(/September 29, 2026/))
    expect(document.querySelectorAll('.date-picker__in-range')).toHaveLength(4)
    fireEvent.click(confirm())
    expect(onConfirm).toHaveBeenCalledWith({
      start: day(2026, 8, 29),
      end: day(2026, 9, 2),
    })
  })

  it('selects a preset range', () => {
    const range = { start: day(2026, 7, 1), end: day(2026, 7, 31) }
    const onConfirm = vi.fn()
    render(
      <DatePicker
        mode="range"
        defaultMonth={september}
        onConfirm={onConfirm}
        presets={[{ label: 'Last month', description: 'August', range }]}
      />,
    )
    fireEvent.click(button(/Last month/))
    expect(button(/Last month/)).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(confirm())
    expect(onConfirm).toHaveBeenCalledWith(range)
  })

  it('moves by arrows, and into the next month', () => {
    render(<DatePicker defaultValue={day(2026, 8, 30)} />)
    fireEvent.keyDown(button(/September 30, 2026/), { key: 'ArrowRight' })
    expect(button(/October 1, 2026/)).toHaveFocus()
    fireEvent.keyDown(button(/October 1, 2026/), { key: 'ArrowDown' })
    expect(button(/October 8, 2026/)).toHaveFocus()
    fireEvent.keyDown(button(/October 8, 2026/), { key: 'PageUp' })
    expect(button(/September 8, 2026/)).toHaveFocus()
  })

  it('has one day in the tab order', () => {
    render(<DatePicker defaultMonth={september} />)
    expect(
      document.querySelectorAll('.date-picker__day[tabindex="0"]'),
    ).toHaveLength(1)
  })

  it('changes month, year and years', () => {
    render(<DatePicker defaultMonth={september} />)
    fireEvent.click(button('Next month'))
    expect(screen.getByRole('grid')).toHaveAccessibleName('October 2026')

    fireEvent.click(button('October, choose month'))
    expect(button('Oct')).toHaveFocus()
    fireEvent.click(button('Mar'))
    expect(screen.getByRole('grid')).toHaveAccessibleName('March 2026')

    fireEvent.click(button('2026, choose year'))
    expect(screen.getByText('2019-2027')).toBeInTheDocument()
    fireEvent.click(button('Next years'))
    expect(screen.getByText('2028-2036')).toBeInTheDocument()
    fireEvent.click(button('2030'))
    expect(screen.getByRole('grid')).toHaveAccessibleName('March 2030')
  })

  it('does not offer days outside min and max', () => {
    render(
      <DatePicker
        defaultMonth={september}
        min={day(2026, 8, 10)}
        max={day(2026, 8, 20)}
      />,
    )
    expect(button(/September 9, 2026/)).toBeDisabled()
    expect(button(/September 10, 2026/)).toBeEnabled()
    expect(button(/September 21, 2026/)).toBeDisabled()
  })

  it('passes ref, class and props through', () => {
    const ref = createRef<HTMLDivElement>()
    render(<DatePicker ref={ref} className="extra" aria-label="Start" />)
    expect(ref.current).toHaveClass('date-picker', 'extra')
    expect(ref.current).toHaveAccessibleName('Start')
  })
})
