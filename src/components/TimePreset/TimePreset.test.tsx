import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { TimePreset } from './TimePreset'

const options = [
  { value: '1h', label: 'Last hour' },
  { value: '24h', label: 'Last 24 hours' },
]
const field = () => screen.getByRole('combobox', { name: 'Time preset' })
const clear = () => screen.queryByRole('button', { name: 'Clear time preset' })

describe('TimePreset', () => {
  it('starts empty, with a placeholder and nothing to clear', () => {
    render(<TimePreset label="Time preset" options={options} />)
    expect(field()).toHaveTextContent('Select time preset')
    expect(clear()).toBeNull()
  })

  it('picks one preset and closes the list', () => {
    const onValueChange = vi.fn()
    render(
      <TimePreset
        label="Time preset"
        options={options}
        onValueChange={onValueChange}
      />,
    )
    fireEvent.click(field())
    fireEvent.click(screen.getByRole('option', { name: 'Last hour' }))
    expect(onValueChange).toHaveBeenCalledWith('1h')
    expect(field()).toHaveTextContent('Last hour')
    expect(screen.queryByRole('listbox')).toBeNull()
  })

  it('clears the choice and returns focus to the field', () => {
    const onValueChange = vi.fn()
    render(
      <TimePreset
        label="Time preset"
        options={options}
        defaultValue="1h"
        onValueChange={onValueChange}
      />,
    )
    fireEvent.click(clear()!)
    expect(onValueChange).toHaveBeenCalledWith('')
    expect(field()).toHaveTextContent('Select time preset')
    expect(field()).toHaveFocus()
    expect(clear()).toBeNull()
  })

  it('follows a controlled value', () => {
    render(<TimePreset label="Time preset" options={options} value="24h" />)
    fireEvent.click(clear()!)
    expect(field()).toHaveTextContent('Last 24 hours')
  })

  it('cannot be opened or cleared when disabled', () => {
    render(
      <TimePreset
        label="Time preset"
        options={options}
        defaultValue="1h"
        disabled
      />,
    )
    expect(field()).toBeDisabled()
    expect(clear()).toBeNull()
  })

  it('shows the error instead of the helper text', () => {
    render(
      <TimePreset
        label="Time preset"
        options={options}
        helperText="Choose a preset duration"
        error="Select a valid preset"
      />,
    )
    expect(field()).toHaveAccessibleDescription('Select a valid preset')
    expect(field()).toBeInvalid()
  })

  it('passes ref and class through', () => {
    const ref = createRef<HTMLButtonElement>()
    const { container } = render(
      <TimePreset
        aria-label="Time preset"
        options={options}
        ref={ref}
        className="extra"
      />,
    )
    expect(ref.current).toBe(field())
    expect(container.firstElementChild).toHaveClass('time-preset', 'extra')
  })
})
