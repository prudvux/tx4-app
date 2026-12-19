import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { Select } from '@/components/Select'

const options = [
  { value: 'steel', label: 'Steel' },
  { value: 'alu', label: 'Aluminium', disabled: true },
  { value: 'copper', label: 'Copper' },
]
const field = () => screen.getByRole('combobox', { name: 'Material' })
const option = (name: string) => screen.getByRole('option', { name })
const list = () => screen.queryByRole('listbox')
const key = (k: string, on: Element = field()) =>
  fireEvent.keyDown(on, { key: k })
const setup = (props = {}) =>
  render(<Select label="Material" options={options} {...props} />)

describe('Select', () => {
  test('is named by its label and shows the placeholder', () => {
    setup({ required: true })
    expect(field()).toHaveTextContent('Select')
    expect(field()).toBeRequired()
    expect(field()).toHaveAttribute('aria-expanded', 'false')
  })

  test.each(['normal', 'large'] as const)('applies the %s size', (size) => {
    const { container } = setup({ size })
    expect(container.querySelector(`.input-text--${size}`)).toBeInTheDocument()
  })

  test('opens on click and chooses an option', () => {
    const onValueChange = vi.fn()
    setup({ onValueChange })
    fireEvent.click(field())
    fireEvent.click(option('Copper'))
    expect(onValueChange).toHaveBeenCalledWith('copper')
    expect(field()).toHaveTextContent('Copper')
    expect(list()).not.toBeInTheDocument()
    expect(field()).toHaveFocus()
  })

  test('works from the keyboard and skips disabled options', () => {
    setup()
    key('ArrowDown')
    expect(field()).toHaveAttribute('aria-activedescendant', option('Steel').id)
    key('ArrowDown')
    expect(field()).toHaveAttribute(
      'aria-activedescendant',
      option('Copper').id,
    )
    key('Enter')
    expect(field()).toHaveTextContent('Copper')
  })

  test('jumps to a typed letter', () => {
    setup()
    key('ArrowDown')
    key('c')
    key(' ')
    expect(field()).toHaveTextContent('Copper')
  })

  test.each(['Escape', 'Tab'])('closes on %s without choosing', (k) => {
    setup()
    key('Enter')
    key(k)
    expect(list()).not.toBeInTheDocument()
    expect(field()).toHaveTextContent('Select')
  })

  test('closes on a click elsewhere', () => {
    setup()
    fireEvent.click(field())
    fireEvent.pointerDown(document.body)
    expect(list()).not.toBeInTheDocument()
  })

  test('does not choose a disabled option', () => {
    setup()
    fireEvent.click(field())
    fireEvent.click(option('Aluminium'))
    expect(option('Aluminium')).toHaveAttribute('aria-disabled', 'true')
    expect(field()).toHaveTextContent('Select')
  })

  test('filters, then chooses from the search box', () => {
    setup({ filterable: true })
    fireEvent.click(field())
    const search = screen.getByRole('combobox', { name: 'Search options' })
    expect(search).toHaveFocus()
    fireEvent.change(search, { target: { value: 'cop' } })
    expect(screen.getAllByRole('option')).toHaveLength(1)
    fireEvent.change(search, { target: { value: 'zz' } })
    expect(screen.getByText('No options')).toBeInTheDocument()
    key('Escape', search)
    expect(search).toHaveValue('')
    key('End', search)
    key('ArrowDown', search)
    key('Enter', search)
    expect(field()).toHaveTextContent('Copper')
  })

  test('returns focus to the field on Tab from the search box', () => {
    setup({ filterable: true })
    fireEvent.click(field())
    key('Tab', screen.getByRole('combobox', { name: 'Search options' }))
    expect(list()).not.toBeInTheDocument()
    expect(field()).toHaveFocus()
  })

  test('cannot be opened when disabled, and sends its value', () => {
    const { container } = setup({ disabled: true, name: 'm' })
    fireEvent.click(field())
    expect(field()).toBeDisabled()
    expect(list()).not.toBeInTheDocument()
    expect(container.querySelector('input[name="m"]')).toBeDisabled()
  })

  test('follows a controlled value and shows errors', () => {
    setup({ value: 'steel', error: 'Pick another' })
    fireEvent.click(field())
    fireEvent.click(option('Copper'))
    expect(field()).toHaveTextContent('Steel')
    expect(field()).toBeInvalid()
    expect(field()).toHaveAccessibleDescription('Pick another')
  })
})

describe('Select placement', () => {
  test('opens the list above the field when asked', () => {
    render(
      <Select
        aria-label="Rows"
        placement="top"
        options={[{ value: '1', label: 'One' }]}
      />,
    )
    fireEvent.click(screen.getByRole('combobox', { name: 'Rows' }))
    expect(document.querySelector('.select__panel--top')).toBeTruthy()
  })

  test('opens below by default', () => {
    render(
      <Select aria-label="Rows" options={[{ value: '1', label: 'One' }]} />,
    )
    fireEvent.click(screen.getByRole('combobox', { name: 'Rows' }))
    expect(document.querySelector('.select__panel--bottom')).toBeTruthy()
  })
})
