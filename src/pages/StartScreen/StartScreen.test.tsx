import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { StartScreen } from './StartScreen'

test('greets the user and offers a search and recent tests', () => {
  render(<StartScreen />)
  expect(
    screen.getByRole('heading', { level: 1, name: 'Hello Manfred' }),
  ).toBeInTheDocument()
  expect(
    screen.getByRole('searchbox', { name: 'Find a test' }),
  ).toBeInTheDocument()
  const recent = within(screen.getByRole('region', { name: 'Recent tests' }))
  expect(recent.getAllByRole('article')).toHaveLength(4)
})

test('expands and collapses the side navigation', () => {
  render(<StartScreen />)
  const nav = within(screen.getByRole('navigation', { name: 'Main' }))
  const item = nav.getByRole('button', { name: 'System configuration' })
  expect(item).not.toHaveTextContent('System configuration')
  fireEvent.pointerEnter(item.parentElement!)
  expect(nav.getByRole('tooltip')).toHaveTextContent('System configuration')

  fireEvent.click(nav.getByRole('button', { name: 'Expand navigation' }))
  expect(item).toHaveTextContent('System configuration')
  expect(nav.queryByRole('tooltip')).not.toBeInTheDocument()
  expect(nav.getByRole('button', { name: 'Create New' })).toHaveTextContent(
    'Create New',
  )

  fireEvent.click(nav.getByRole('button', { name: 'Collapse' }))
  expect(item).not.toHaveTextContent('System configuration')
})
