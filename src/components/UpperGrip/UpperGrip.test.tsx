import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { UpperGrip } from './UpperGrip'
import { upperGrip } from './upperGripModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<UpperGrip />)
  expect(screen.getByRole('figure')).toHaveTextContent('Upper grip')
  expect(screen.getByRole('figure')).toHaveTextContent(upperGrip.description)
})

test('builds the model where the drawing has it', () => {
  expectModelInside(upperGrip, [566, 515, 694, 610])
})
