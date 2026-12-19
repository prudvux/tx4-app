import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { BaseStand } from './BaseStand'
import { baseStand } from './baseStandModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<BaseStand />)
  expect(screen.getByRole('figure')).toHaveTextContent('Base and stand')
  expect(screen.getByRole('figure')).toHaveTextContent(baseStand.description)
})

test('builds the model where the drawing has it', () => {
  expectModelInside(baseStand, [385, 298, 876, 1232])
})
