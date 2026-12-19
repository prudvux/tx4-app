import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { UnitInput } from '@/components/UnitInput'

const units = ['N', 'kN', 'lbf']
const input = () => screen.getByRole('textbox')
const button = () => screen.getByRole('button')
const option = (name: string) => screen.getByRole('option', { name })
const menu = () => screen.queryByRole('listbox')

describe('UnitInput', () => {
  test('names the field and describes it with the unit', () => {
    render(<UnitInput label="Force" units={units} />)
    expect(input()).toHaveAccessibleName('Force')
    expect(input()).toHaveAccessibleDescription('N')
    expect(input()).toHaveAttribute('inputmode', 'decimal')
    expect(button()).toHaveAccessibleName('Unit: N')
  })

  test.each(['normal', 'large'] as const)('applies the %s size', (size) => {
    const { container } = render(
      <UnitInput label="F" units={units} size={size} />,
    )
    expect(container.firstChild).toHaveClass(`input-text--${size}`)
  })

  test('picks a unit and keeps the value', () => {
    const onUnitChange = vi.fn()
    render(
      <UnitInput
        label="F"
        units={units}
        defaultValue="10"
        onUnitChange={onUnitChange}
      />,
    )
    fireEvent.click(button())
    expect(option('N')).toHaveFocus()
    fireEvent.click(option('kN'))
    expect(onUnitChange).toHaveBeenCalledWith('kN')
    expect(button()).toHaveAccessibleName('Unit: kN')
    expect(button()).toHaveFocus()
    expect(input()).toHaveValue('10')
    expect(menu()).not.toBeInTheDocument()
  })

  test('works from the keyboard', () => {
    render(<UnitInput label="F" units={units} />)
    fireEvent.keyDown(button(), { key: 'ArrowDown' })
    fireEvent.keyDown(option('N'), { key: 'End' })
    expect(option('lbf')).toHaveFocus()
    fireEvent.keyDown(option('lbf'), { key: 'ArrowUp' })
    fireEvent.keyDown(option('kN'), { key: 'Enter' })
    expect(button()).toHaveAccessibleName('Unit: kN')
  })

  test('closes on Escape and when focus leaves', () => {
    render(<UnitInput label="F" units={units} />)
    fireEvent.click(button())
    fireEvent.keyDown(option('N'), { key: 'Escape' })
    expect(menu()).not.toBeInTheDocument()
    fireEvent.click(button())
    fireEvent.blur(option('N'), { relatedTarget: input() })
    expect(menu()).not.toBeInTheDocument()
  })

  test('follows a controlled unit', () => {
    render(<UnitInput label="F" units={units} unit="lbf" />)
    fireEvent.click(button())
    fireEvent.click(option('N'))
    expect(button()).toHaveAccessibleName('Unit: lbf')
  })

  test.each([{ disabled: true }, { readOnly: true }])(
    'locks the unit when %o',
    (props) => {
      render(<UnitInput label="F" units={units} {...props} />)
      expect(button()).toBeDisabled()
    },
  )
})
