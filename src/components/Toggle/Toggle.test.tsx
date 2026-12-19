import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { Toggle } from '@/components/Toggle'

const toggle = () => screen.getByRole('switch', { name: 'Auto save' })

describe('Toggle', () => {
  test('is a switch named by its label, off by default', () => {
    render(<Toggle label="Auto save" />)
    expect(toggle()).not.toBeChecked()
  })

  test('can be named without a visible label', () => {
    render(<Toggle aria-label="Auto save" />)
    expect(toggle()).toBeInTheDocument()
  })

  test('turns on and off from the switch or the label', () => {
    const onChange = vi.fn()
    render(<Toggle label="Auto save" onChange={onChange} />)
    fireEvent.click(toggle())
    expect(toggle()).toBeChecked()
    fireEvent.click(screen.getByText('Auto save'))
    expect(toggle()).not.toBeChecked()
    expect(onChange).toHaveBeenCalledTimes(2)
  })

  test('follows a controlled value', () => {
    render(<Toggle label="Auto save" checked onChange={() => {}} />)
    fireEvent.click(toggle())
    expect(toggle()).toBeChecked()
  })

  test('cannot be changed when disabled', () => {
    const onChange = vi.fn()
    render(<Toggle label="Auto save" disabled onChange={onChange} />)
    fireEvent.click(screen.getByText('Auto save'))
    expect(toggle()).toBeDisabled()
    expect(toggle()).not.toBeChecked()
    expect(onChange).not.toHaveBeenCalled()
  })

  test('passes native props, className and ref through', () => {
    const ref = createRef<HTMLInputElement>()
    const { container } = render(
      <Toggle ref={ref} label="Auto save" name="auto" className="mine" />,
    )
    expect(ref.current).toBe(toggle())
    expect(toggle()).toHaveAttribute('name', 'auto')
    expect(container.firstChild).toHaveClass('toggle', 'mine')
  })
})
