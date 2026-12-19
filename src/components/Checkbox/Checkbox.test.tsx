import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { Checkbox } from '@/components/Checkbox'

const box = (name: string) =>
  screen.getByRole<HTMLInputElement>('checkbox', { name })

describe('Checkbox', () => {
  test('is a regular checkbox named by its label', () => {
    const { container } = render(<Checkbox label="Terms" />)
    expect(box('Terms')).not.toBeChecked()
    expect(container.firstChild).toHaveClass('checkbox--regular')
  })

  test('applies the large size', () => {
    const { container } = render(<Checkbox label="Terms" size="large" />)
    expect(container.firstChild).toHaveClass('checkbox--large')
  })

  test('toggles when the label or subtext is clicked', () => {
    const onChange = vi.fn()
    render(<Checkbox label="Terms" subtext="Required" onChange={onChange} />)
    fireEvent.click(screen.getByText('Terms'))
    expect(box('Terms')).toBeChecked()
    fireEvent.click(screen.getByText('Required'))
    expect(box('Terms')).not.toBeChecked()
    expect(onChange).toHaveBeenCalledTimes(2)
  })

  test('uses the subtext as the description, not the name', () => {
    render(
      <>
        <Checkbox label="Terms" subtext="Required" aria-describedby="more" />
        <span id="more">Read first.</span>
      </>,
    )
    expect(box('Terms')).toHaveAccessibleDescription('Read first. Required')
  })

  test('lets aria-label override a visible label', () => {
    render(<Checkbox label="All" subtext="3 rows" aria-label="Select all" />)
    expect(box('Select all')).toHaveAccessibleDescription('3 rows')
  })

  test('sets and clears the indeterminate state', () => {
    const { rerender } = render(<Checkbox label="All" indeterminate />)
    expect(box('All').indeterminate).toBe(true)
    rerender(<Checkbox label="All" />)
    expect(box('All').indeterminate).toBe(false)
  })

  test('cannot be changed when disabled', () => {
    const onChange = vi.fn()
    render(<Checkbox label="Terms" disabled onChange={onChange} />)
    fireEvent.click(screen.getByText('Terms'))
    expect(box('Terms')).not.toBeChecked()
    expect(onChange).not.toHaveBeenCalled()
  })

  test('can be named without a label, and passes object and function refs', () => {
    const ref = createRef<HTMLInputElement>()
    const callback = vi.fn()
    render(
      <>
        <Checkbox ref={ref} aria-label="Row one" />
        <Checkbox ref={callback} aria-label="Row two" />
      </>,
    )
    expect(ref.current).toBe(box('Row one'))
    expect(callback).toHaveBeenCalledWith(box('Row two'))
  })
})
