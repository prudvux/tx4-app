import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { LoadCell } from './LoadCell'
import { loadCell } from './loadCellModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<LoadCell />)
  expect(screen.getByRole('figure')).toHaveTextContent('Load cell')
  expect(screen.getByRole('figure')).toHaveTextContent(loadCell.description)
})

test('builds the model where the drawing has it', () => {
  expectModelInside(loadCell, [584, 465, 756, 520])
})
