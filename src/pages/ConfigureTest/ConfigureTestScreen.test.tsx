import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, test } from 'vitest'
import { ConfigureTestScreen } from './ConfigureTestScreen'
import { convert } from './values'

beforeEach(() => {
  sessionStorage.clear()
})

const card = () => screen.getByRole('group', { name: /^Step \d of 7/ })
const field = (name: string) =>
  screen.getByRole('textbox', { name, hidden: false })
const search = () =>
  screen.getByRole('combobox', { name: 'Search by results or parameters' })
const press = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }))

test('walks through the steps', () => {
  render(<ConfigureTestScreen />)
  expect(card()).toHaveAccessibleName(/Test & Specimen Definition/)

  press('Next')

  expect(card()).toHaveAccessibleName(/Results & Evaluation/)
})

test('shows parameters for the results that are switched on', () => {
  render(<ConfigureTestScreen />)
  press('Results & Evaluation')
  press('Additional parameters')
  expect(screen.getByText('No Parameters Found')).toBeInTheDocument()

  fireEvent.click(screen.getByRole('switch', { name: 'Tensile Modulus' }))
  press('Tensile Modulus')

  expect(
    screen.getByRole('checkbox', { name: 'Tensile Modulus Eₜ (MPa)' }),
  ).toBeChecked()
})

test('flags grips too close for the gage length, and links the two', () => {
  render(<ConfigureTestScreen />)
  press('Test Preparation & Pre-load')

  fireEvent.change(field('Grip-to-grip separation at start position'), {
    target: { value: '75' },
  })
  expect(
    screen.getByText('Conflicts with dependent parameter.'),
  ).toBeInTheDocument()
  expect(
    screen.getByRole('button', {
      name: 'Test Preparation & Pre-load: needs attention',
    }),
  ).toBeInTheDocument()

  fireEvent.click(screen.getByRole('link', { name: 'Gage length' }))

  expect(card()).toHaveAccessibleName(/Strain Measurement/)
  expect(field('Gage length standard travel')).toHaveFocus()
})

test('finds a hidden parameter and opens the drawer on it', () => {
  render(<ConfigureTestScreen />)
  fireEvent.focus(search())
  expect(screen.getByText('Recent searches')).toBeInTheDocument()

  fireEvent.change(search(), { target: { value: 'opening time' } })
  fireEvent.click(screen.getByRole('option', { name: /Opening time/ }))

  expect(card()).toHaveAccessibleName(/Specimen Gripping/)
  expect(field('Opening time')).toHaveFocus()
})

test('explains an unavailable result and reports no match', () => {
  render(<ConfigureTestScreen />)

  fireEvent.change(search(), { target: { value: 'yield stress' } })
  expect(screen.getByRole('option')).toHaveTextContent(
    'Not calculated: switch on Yield Point.',
  )

  fireEvent.change(search(), { target: { value: 'zzz' } })
  expect(screen.getByText('No match found')).toBeInTheDocument()
})

test('converts between units of one kind', () => {
  expect(convert('115', 'mm', 'cm')).toBe('11.5')
  expect(convert('10', 'N', 'kN')).toBe('0.01')
  expect(convert('', 'mm', 'cm')).toBe('')
})
