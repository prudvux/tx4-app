import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { MultiSelect, type MultiSelectOption } from '@/components/MultiSelect'

const flat = [
  { value: 'steel', label: 'Steel' },
  { value: 'alu', label: 'Aluminium', disabled: true },
  { value: 'copper', label: 'Copper' },
]
const tree: MultiSelectOption[] = [
  {
    value: 'eng',
    label: 'Engineering',
    children: [
      { value: 'front', label: 'Frontend' },
      { value: 'back', label: 'Backend' },
      { value: 'ops', label: 'Operations', disabled: true },
    ],
  },
  { value: 'research', label: 'Research' },
]

const field = () => screen.getByRole('combobox', { name: 'Teams' })
const search = () => screen.getByRole('combobox', { name: 'Search options' })
const option = (name: string) => screen.getByRole('option', { name })
const item = (name: string) => screen.getByRole('treeitem', { name })
const key = (k: string) => fireEvent.keyDown(search(), { key: k })
const setup = (props = {}) =>
  render(<MultiSelect label="Teams" options={flat} {...props} />)

describe('MultiSelect', () => {
  test('shows the placeholder and is named by its label', () => {
    setup({ required: true })
    expect(field()).toHaveTextContent('Select')
    expect(field()).toBeRequired()
  })

  test.each(['normal', 'large'] as const)('applies the %s size', (size) => {
    const { container } = setup({ size })
    expect(container.querySelector(`.input-text--${size}`)).toBeInTheDocument()
  })

  test('ticks several options and stays open', () => {
    const onValueChange = vi.fn()
    setup({ onValueChange })
    fireEvent.click(field())
    fireEvent.click(option('Steel'))
    fireEvent.click(option('Copper'))
    expect(onValueChange).toHaveBeenLastCalledWith(['steel', 'copper'])
    expect(option('Steel')).toHaveAttribute('aria-selected', 'true')
    expect(field()).toHaveAccessibleDescription('Steel, Copper')
    fireEvent.click(option('Steel'))
    expect(onValueChange).toHaveBeenLastCalledWith(['copper'])
  })

  test('removes a chip', () => {
    setup({ defaultValue: ['steel', 'copper'] })
    fireEvent.click(screen.getByRole('button', { name: 'Remove Steel' }))
    expect(screen.queryByText('Steel')).not.toBeInTheDocument()
    expect(field()).toHaveFocus()
  })

  test('works from the search box by keyboard, skipping disabled', () => {
    setup()
    fireEvent.click(field())
    expect(search()).toHaveFocus()
    key('ArrowDown')
    key('Enter')
    expect(option('Copper')).toHaveAttribute('aria-selected', 'true')
    fireEvent.change(search(), { target: { value: 'st' } })
    expect(screen.getAllByRole('option')).toHaveLength(1)
    key('Escape')
    expect(search()).toHaveValue('')
    fireEvent.change(search(), { target: { value: 'zz' } })
    expect(screen.getByText('No options')).toBeInTheDocument()
  })

  test.each(['Escape', 'Tab'])('closes on %s', (k) => {
    setup()
    fireEvent.click(field())
    key(k)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(field()).toHaveFocus()
  })

  test('works without a search box and closes on a click elsewhere', () => {
    setup({ filterable: false })
    fireEvent.keyDown(field(), { key: 'ArrowDown' })
    fireEvent.keyDown(field(), { key: ' ' })
    expect(option('Steel')).toHaveAttribute('aria-selected', 'true')
    fireEvent.pointerDown(document.body)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  test('cannot be changed when disabled, and sends its values', () => {
    const { container } = setup({
      disabled: true,
      name: 't',
      defaultValue: ['steel', 'copper'],
    })
    fireEvent.click(field())
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Remove/ })).toBeNull()
    expect(container.querySelectorAll('input[name="t"]')).toHaveLength(2)
  })

  test('follows a controlled value', () => {
    setup({ value: ['steel'] })
    fireEvent.click(field())
    fireEvent.click(option('Copper'))
    expect(option('Copper')).toHaveAttribute('aria-selected', 'false')
  })

  test('ticks a parent’s enabled children and shows a mixed state', () => {
    const onValueChange = vi.fn()
    setup({ options: tree, onValueChange, defaultExpanded: ['eng'] })
    fireEvent.click(field())
    fireEvent.click(item('Frontend'))
    expect(item('Engineering')).toHaveAttribute('aria-checked', 'mixed')
    fireEvent.click(item('Engineering'))
    expect(onValueChange).toHaveBeenLastCalledWith(['front', 'back'])
    fireEvent.click(item('Engineering'))
    expect(onValueChange).toHaveBeenLastCalledWith([])
  })

  test('locks everything under a disabled parent', () => {
    const onValueChange = vi.fn()
    setup({
      options: [{ ...tree[0], disabled: true }],
      defaultValue: ['front'],
      defaultExpanded: ['eng'],
      onValueChange,
    })
    fireEvent.click(field())
    fireEvent.click(item('Backend'))
    expect(item('Backend')).toHaveAttribute('aria-disabled', 'true')
    expect(onValueChange).not.toHaveBeenCalled()
    expect(screen.queryByRole('button', { name: /Remove/ })).toBeNull()
  })

  test('opens and closes branches with the arrows and the chevron', () => {
    const { container } = setup({ options: tree })
    fireEvent.click(field())
    expect(screen.getAllByRole('treeitem')).toHaveLength(2)
    key('ArrowRight')
    expect(item('Frontend')).toHaveAttribute('aria-level', '2')
    key('ArrowRight')
    key('ArrowLeft')
    key('ArrowLeft')
    expect(screen.getAllByRole('treeitem')).toHaveLength(2)
    fireEvent.click(container.querySelector('.multi-select__toggle')!)
    expect(item('Engineering')).toHaveAttribute('aria-expanded', 'true')
    expect(item('Engineering')).toHaveAttribute('aria-checked', 'false')
  })

  test('search opens the branches that match', () => {
    setup({ options: tree })
    fireEvent.click(field())
    fireEvent.change(search(), { target: { value: 'back' } })
    expect(screen.getAllByRole('treeitem')).toHaveLength(2)
    expect(item('Backend')).toBeInTheDocument()
  })
})
