import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { LowerGrip } from './LowerGrip'
import { lowerGrip } from './lowerGripModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<LowerGrip />)
  expect(screen.getByRole('figure')).toHaveTextContent('Lower grip')
  expect(screen.getByRole('figure')).toHaveTextContent(lowerGrip.description)
})

test('builds the model where the drawing has it', () => {
  expectModelInside(lowerGrip, [566, 678, 694, 784])
})
