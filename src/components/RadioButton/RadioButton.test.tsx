import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { RadioButton } from '@/components/RadioButton'

const radio = (name: string) => screen.getByRole('radio', { name })

describe('RadioButton', () => {
  test('is a medium radio named by its label', () => {
    const { container } = render(<RadioButton label="Steel" />)
    expect(radio('Steel')).not.toBeChecked()
    expect(container.firstChild).toHaveClass('radio-button--medium')
  })

  test.each(['small', 'medium', 'large'] as const)(
    'applies the %s size',
    (size) => {
      const { container } = render(<RadioButton label="Steel" size={size} />)
      expect(container.firstChild).toHaveClass(`radio-button--${size}`)
    },
  )

  test('allows one choice per name', () => {
    const onChange = vi.fn()
    render(
      <>
        <RadioButton name="m" label="Steel" defaultChecked />
        <RadioButton name="m" label="Copper" onChange={onChange} />
      </>,
    )
    fireEvent.click(screen.getByText('Copper'))
    expect(radio('Copper')).toBeChecked()
    expect(radio('Steel')).not.toBeChecked()
    expect(onChange).toHaveBeenCalledOnce()
  })

  test('cannot be chosen when disabled', () => {
    const onChange = vi.fn()
    render(<RadioButton label="Steel" disabled onChange={onChange} />)
    fireEvent.click(screen.getByText('Steel'))
    expect(radio('Steel')).toBeDisabled()
    expect(onChange).not.toHaveBeenCalled()
  })

  test('can be named without a label, and passes ref and value', () => {
    const ref = createRef<HTMLInputElement>()
    render(<RadioButton ref={ref} aria-label="Steel" value="st" />)
    expect(ref.current).toBe(radio('Steel'))
    expect(radio('Steel')).toHaveAttribute('value', 'st')
  })
})
