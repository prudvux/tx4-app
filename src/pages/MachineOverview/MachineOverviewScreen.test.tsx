import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { MachineOverviewScreen } from './MachineOverviewScreen'

afterEach(() => {
  window.location.hash = ''
})

test('summarises the series and its linked system', () => {
  render(<MachineOverviewScreen />)

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    'Tensile Tests_261108_ISO 527-2',
  )
  expect(screen.getByText('7/8')).toBeInTheDocument()
  expect(screen.getByText('No Results Found')).toBeInTheDocument()
  expect(screen.getByText(/is not active/)).toBeInTheDocument()
})

test('opens the test configuration', () => {
  render(<MachineOverviewScreen />)

  fireEvent.click(screen.getByRole('button', { name: 'Configure test' }))

  expect(window.location.hash).toBe('#/test-series/tensile/configure')
})
