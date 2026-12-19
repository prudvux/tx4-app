import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { InputText, Textarea } from '@/components/InputText'

const input = () => screen.getByRole('textbox')

describe('InputText', () => {
  test('is named by its label, or by aria-label', () => {
    const { unmount } = render(<InputText label="Name" required />)
    expect(input()).toHaveAccessibleName('Name')
    expect(input()).toBeRequired()
    unmount()
    render(<InputText aria-label="Force" />)
    expect(input()).toHaveAccessibleName('Force')
  })

  test.each(['normal', 'large'] as const)('applies the %s size', (size) => {
    const { container } = render(<InputText label="S" size={size} />)
    expect(container.firstChild).toHaveClass(`input-text--${size}`)
  })

  test('applies the sharp corner', () => {
    const { container } = render(<InputText label="S" corner="sharp" />)
    expect(container.firstChild).toHaveClass('input-text--sharp')
  })

  test('passes through native props, ref and className', () => {
    const ref = createRef<HTMLInputElement>()
    const onChange = vi.fn()
    const { container } = render(
      <InputText
        label="S"
        ref={ref}
        className="extra"
        name="n"
        onChange={onChange}
      />,
    )
    fireEvent.change(input(), { target: { value: 'a' } })
    expect(onChange).toHaveBeenCalledOnce()
    expect(ref.current).toBe(input())
    expect(input()).toHaveAttribute('name', 'n')
    expect(input()).toHaveAttribute('type', 'text')
    expect(container.firstChild).toHaveClass('extra')
  })

  test('describes the field with the unit and helper text', () => {
    render(<InputText label="S" suffix="kN" helperText="Peak force" />)
    expect(input()).toHaveAccessibleDescription('kN Peak force')
    expect(input()).not.toBeInvalid()
  })

  test('shows the error over success and helper text', () => {
    const { container } = render(
      <InputText label="S" helperText="Help" success="Saved" error="Wrong" />,
    )
    expect(input()).toBeInvalid()
    expect(input()).toHaveAccessibleDescription('Wrong')
    expect(container.firstChild).not.toHaveClass('input-text--success')
  })

  test('shows a success message', () => {
    const { container } = render(<InputText label="S" success="Saved" />)
    expect(input()).toHaveAccessibleDescription('Saved')
    expect(container.firstChild).toHaveClass('input-text--success')
  })

  test('disables the input', () => {
    render(<InputText label="S" disabled />)
    expect(input()).toBeDisabled()
  })
})

describe('Textarea', () => {
  test('counts the characters remaining', () => {
    render(<Textarea label="Description" maxLength={250} showCount />)
    expect(input()).toHaveAccessibleDescription('250 characters remaining')
    fireEvent.change(input(), { target: { value: 'hello' } })
    expect(input()).toHaveAccessibleDescription('245 characters remaining')
  })

  test('is a textarea and takes a ref', () => {
    const ref = createRef<HTMLTextAreaElement>()
    render(<Textarea label="Description" ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement)
  })
})
