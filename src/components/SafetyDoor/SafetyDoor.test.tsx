import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { SafetyDoor } from './SafetyDoor'
import { safetyDoor } from './safetyDoorModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<SafetyDoor />)
  expect(screen.getByRole('figure')).toHaveTextContent('Safety door')
  expect(screen.getByRole('figure')).toHaveTextContent(safetyDoor.description)
})

test('builds the model where the drawing has it', () => {
  expectModelInside(safetyDoor, [274, 51, 508, 792])
})
