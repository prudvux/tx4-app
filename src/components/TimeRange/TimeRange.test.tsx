import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { TimeRange } from './TimeRange'

const day = (d: number) => new Date(2026, 8, d)
const button = (name: string | RegExp) => screen.getByRole('button', { name })
const dialog = () => screen.queryByRole('dialog')

describe('TimeRange', () => {
  it('fills both dates from the range calendar', () => {
    const onChange = vi.fn()
    render(
      <TimeRange
        defaultValue={{ start: { date: day(16) }, end: { date: day(23) } }}
        onChange={onChange}
      />,
    )
    fireEvent.click(button('Start date: 16/09/26'))
    expect(dialog()).toHaveAccessibleName('Date range')
    expect(screen.getAllByRole('grid')).toHaveLength(2)
    fireEvent.click(button(/September 2, 2026/))
    fireEvent.click(button(/September 4, 2026/))
    fireEvent.click(button('Confirm'))
    expect(onChange).toHaveBeenCalledWith({
      start: { date: day(2) },
      end: { date: day(4) },
    })
    expect(dialog()).not.toBeInTheDocument()
    expect(button('Start date: 02/09/26')).toHaveFocus()
    expect(button('End date: 04/09/26')).toBeInTheDocument()
  })

  it('has one field and one calendar for a single date', () => {
    const onChange = vi.fn()
    render(
      <TimeRange
        type="single-date"
        defaultValue={{ start: { date: day(1) }, end: {} }}
        onChange={onChange}
      />,
    )
    expect(screen.getAllByRole('group')).toHaveLength(1)
    fireEvent.click(button('Start date: 01/09/26'))
    expect(screen.getAllByRole('grid')).toHaveLength(1)
    fireEvent.click(button(/September 5, 2026/))
    fireEvent.click(button('Confirm'))
    expect(onChange.mock.calls[0][0].start.date).toEqual(day(5))
  })

  it('picks each time from its own list', () => {
    const onChange = vi.fn()
    render(<TimeRange type="time" onChange={onChange} />)
    fireEvent.click(button('End time: Select Time'))
    expect(dialog()).toHaveAccessibleName('End time')
    fireEvent.click(screen.getByRole('option', { name: '6:45 PM' }))
    expect(onChange).toHaveBeenCalledWith({
      start: {},
      end: { time: '18:45:00' },
    })
    expect(button('End time: 18:45:00')).toHaveFocus()
  })

  it('holds a date and a time on each side', () => {
    const onChange = vi.fn()
    render(<TimeRange type="datetime" onChange={onChange} />)
    fireEvent.click(button('Start time: Select Time'))
    fireEvent.click(screen.getByRole('option', { name: '9:30 AM' }))
    fireEvent.click(button('Start date: Select Date'))
    expect(screen.getAllByRole('grid')).toHaveLength(2)
  })

  it('shows a single time in segments', () => {
    render(<TimeRange type="single-time" />)
    expect(button('Start time: Select Time')).toHaveTextContent('hh:mm:ss')
  })

  it('clears one side', () => {
    const onChange = vi.fn()
    render(
      <TimeRange
        defaultValue={{ start: { date: day(16) }, end: { date: day(23) } }}
        onChange={onChange}
      />,
    )
    fireEvent.click(button('Clear start'))
    expect(onChange).toHaveBeenCalledWith({
      start: {},
      end: { date: day(23) },
    })
    expect(button('Start date: Select Date')).toHaveFocus()
    expect(button('Clear start')).toBeDisabled()
  })

  it('closes on Escape, Cancel, a press outside and tabbing away', () => {
    render(
      <>
        <TimeRange />
        <button type="button">Outside</button>
      </>,
    )
    const trigger = button('Start date: Select Date')
    fireEvent.click(trigger)
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' })
    expect(dialog()).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()

    fireEvent.click(trigger)
    fireEvent.click(button('Cancel'))
    expect(dialog()).not.toBeInTheDocument()

    fireEvent.click(trigger)
    fireEvent.pointerDown(button('Outside'))
    expect(dialog()).not.toBeInTheDocument()

    fireEvent.click(trigger)
    fireEvent.focusOut(trigger, { relatedTarget: button('Outside') })
    expect(dialog()).not.toBeInTheDocument()
  })

  it('describes the fields with helper and error text', () => {
    render(<TimeRange helperText="Choose dates" error="Check the range" />)
    expect(button(/Start date/)).toHaveAccessibleDescription(
      'Choose dates Check the range',
    )
  })

  it('cannot be used when disabled', () => {
    render(<TimeRange disabled />)
    for (const each of screen.getAllByRole('button')) {
      expect(each).toBeDisabled()
    }
  })

  it('passes ref, class and props through', () => {
    const ref = createRef<HTMLDivElement>()
    render(<TimeRange ref={ref} className="extra" data-test="x" />)
    expect(ref.current).toHaveClass('time-range', 'extra')
    expect(ref.current).toHaveAttribute('data-test', 'x')
  })
})
