import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { SystemConfigurationsScreen } from './SystemConfigurationsScreen'
import { systemConfigurations } from './systemConfigurationsData'

beforeEach(() => sessionStorage.clear())

const total = systemConfigurations.length
const cards = () => screen.queryAllByRole('article')
const click = (
  role: 'button' | 'option' | 'tab' | 'combobox',
  name: string | RegExp,
) => fireEvent.click(screen.getByRole(role, { name }))

test('lists every configuration, newest first, under its breadcrumb', () => {
  render(<SystemConfigurationsScreen />)
  expect(cards()).toHaveLength(total)
  expect(cards()[0]).toHaveTextContent('Standard Vertical Tensile')
  expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
    'href',
    '#/',
  )
  const nav = within(screen.getByRole('navigation', { name: 'Main' }))
  expect(
    nav.getByRole('link', { name: 'System configuration' }),
  ).toHaveAttribute('aria-current', 'page')
})

test('narrows to my own and sorts by name', () => {
  render(<SystemConfigurationsScreen />)
  click('tab', /My System Configurations/)
  expect(cards()).toHaveLength(4)
  click('tab', /All/)
  click('combobox', 'Sort by')
  click('option', 'Name')
  expect(cards()[0]).toHaveTextContent('Central Specimen Alignment')
})

test('offers the same actions on a card and in the table', () => {
  render(<SystemConfigurationsScreen />)
  const more = 'More actions for ZW1050 Mechanical Grip Testing Setup'
  const items = () =>
    screen.getAllByRole('menuitem').map((item) => item.textContent)
  const expected = [
    'Copy & Edit',
    'Machine Overview',
    'Rename',
    'Edit Thumbnail',
    'Delete',
  ]

  click('button', more)
  expect(items()).toEqual(expected)
  fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' })

  click('button', 'List')
  const table = screen.getByRole('table', { name: 'System configurations' })
  expect(within(table).getByText('27 Nov 2026, 13:15')).toBeInTheDocument()
  click('button', more)
  expect(items()).toEqual(expected)
  // Arrows stay in the menu; the table's own row keys do not take them.
  fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' })
  expect(document.activeElement).toHaveTextContent('Machine Overview')
})

test('offers matches while typing and shows the one picked', () => {
  render(<SystemConfigurationsScreen />)
  const field = screen.getByRole('combobox', { name: 'Search machine setups' })
  fireEvent.focus(field)
  fireEvent.change(field, { target: { value: 'ZW1050' } })
  const results = within(
    screen.getByRole('listbox', { name: 'Search results' }),
  )
  expect(results.getAllByRole('option')).toHaveLength(2)
  expect(cards()).toHaveLength(total)

  fireEvent.keyDown(field, { key: 'ArrowDown' })
  fireEvent.keyDown(field, { key: 'Enter' })
  expect(cards()).toHaveLength(1)
  expect(cards()[0]).toHaveTextContent('ZW1050 Standard Material')

  fireEvent.change(field, { target: { value: '' } })
  expect(cards()).toHaveLength(total)
})

test('applies and resets filters', () => {
  render(<SystemConfigurationsScreen />)
  click('button', 'Filter')
  const apply = screen.getByRole('button', { name: 'Apply filters' })
  expect(apply).toBeDisabled()
  click('combobox', 'Fmax')
  click('option', '50 kN')
  fireEvent.click(apply)
  expect(cards()).toHaveLength(4)

  click('button', 'Filter, 1 applied')
  click('button', 'Reset')
  expect(cards()).toHaveLength(total)
})

afterEach(() => vi.unstubAllGlobals())

test.each([
  [false, true],
  [true, false],
])('in a narrow window (%s) shows the creation date: %s', (narrow, shown) => {
  vi.stubGlobal('matchMedia', () => ({
    matches: narrow,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
  render(<SystemConfigurationsScreen />)
  click('button', 'List')
  expect(screen.queryByText('Creation Date') !== null).toBe(shown)
})
