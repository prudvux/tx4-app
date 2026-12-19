import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { TimePicker } from './TimePicker'
import { twelveHour } from './time'

const button = (name: string) => screen.getByRole('button', { name })
const column = (name: string) => screen.getByRole('listbox', { name })
const chosen = (name: string) =>
  column(name).querySelector('[aria-selected="true"]')?.textContent
const option = (name: string) => screen.getByRole('option', { name })

describe('twelveHour', () => {
  it('writes midnight, noon and the afternoon', () => {
    expect(twelveHour('00:00')).toBe('12:00 AM')
    expect(twelveHour('12:05')).toBe('12:05 PM')
    expect(twelveHour('14:32')).toBe('2:32 PM')
  })
})

describe('TimePicker, scroll', () => {
  it('steps the columns and reports on Confirm', () => {
    const onConfirm = vi.fn()
    render(<TimePicker defaultValue="14:32:22" onConfirm={onConfirm} />)
    fireEvent.click(button('Next hour'))
    fireEvent.click(button('Previous minute'))
    fireEvent.click(column('second').children[4])
    expect(onConfirm).not.toHaveBeenCalled()
    fireEvent.click(button('Confirm'))
    expect(onConfirm).toHaveBeenCalledWith('15:31:24')
  })

  it('takes the keyboard and wraps round', () => {
    const onConfirm = vi.fn()
    render(<TimePicker defaultValue="23:00" onConfirm={onConfirm} />)
    fireEvent.keyDown(column('hour'), { key: 'ArrowDown' })
    fireEvent.keyDown(column('minute'), { key: 'ArrowUp' })
    fireEvent.keyDown(column('second'), { key: 'PageDown' })
    expect(chosen('hour')).toBe('00')
    expect(chosen('minute')).toBe('59')
    expect(chosen('second')).toBe('10')
    fireEvent.keyDown(column('second'), { key: 'End' })
    fireEvent.keyDown(column('second'), { key: 'Enter' })
    expect(onConfirm).toHaveBeenCalledWith('00:59:59')
  })

  it('names the chosen value to assistive technology', () => {
    render(<TimePicker defaultValue="14:32:22" />)
    const id = column('hour').getAttribute('aria-activedescendant')!
    expect(document.getElementById(id)).toHaveTextContent('14')
  })

  it('turns by the mouse wheel', () => {
    render(<TimePicker defaultValue="14:32:22" />)
    fireEvent.wheel(column('hour'), { deltaY: 100 })
    expect(chosen('hour')).toBe('15')
    fireEvent.wheel(column('hour'), { deltaY: -100 })
    expect(chosen('hour')).toBe('14')
  })

  it('goes back to the value on Cancel and Escape', () => {
    const onCancel = vi.fn()
    render(<TimePicker value="14:32:22" onCancel={onCancel} />)
    fireEvent.click(button('Next hour'))
    fireEvent.click(button('Cancel'))
    expect(chosen('hour')).toBe('14')
    fireEvent.click(button('Next hour'))
    fireEvent.keyDown(column('hour'), { key: 'Escape' })
    expect(chosen('hour')).toBe('14')
    expect(onCancel).toHaveBeenCalledTimes(2)
  })

  it('follows a new value', () => {
    const { rerender } = render(<TimePicker value="01:00" />)
    rerender(<TimePicker value="09:30" />)
    expect(chosen('hour')).toBe('09')
    expect(chosen('minute')).toBe('30')
  })
})

describe('TimePicker, dropdown', () => {
  it('lists every quarter hour and picks at once', () => {
    const onConfirm = vi.fn()
    render(<TimePicker mode="dropdown" onConfirm={onConfirm} />)
    expect(screen.getAllByRole('option')).toHaveLength(96)
    fireEvent.click(option('10:45 AM'))
    expect(onConfirm).toHaveBeenCalledWith('10:45:00')
    expect(option('10:45 AM')).toHaveAttribute('aria-selected', 'true')
  })

  it('moves focus by arrows, with one row in the tab order', () => {
    render(<TimePicker mode="dropdown" defaultValue="10:30" />)
    expect(option('10:30 AM')).toHaveAttribute('tabindex', '0')
    fireEvent.keyDown(option('10:30 AM'), { key: 'ArrowDown' })
    expect(option('10:45 AM')).toHaveFocus()
    expect(option('10:30 AM')).toHaveAttribute('tabindex', '-1')
  })

  it('lists the times given', () => {
    render(<TimePicker mode="dropdown" options={['09:00', '17:00']} />)
    expect(screen.getAllByRole('option')).toHaveLength(2)
    expect(option('5:00 PM')).toBeInTheDocument()
  })

  it('passes ref, class and props through', () => {
    const ref = createRef<HTMLDivElement>()
    render(<TimePicker ref={ref} className="extra" aria-label="Start" />)
    expect(ref.current).toHaveClass('time-picker', 'extra')
    expect(ref.current).toHaveAccessibleName('Start')
  })
})
