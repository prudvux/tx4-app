import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { MakroXtens } from './MakroXtens'
import { makroXtens } from './makroXtensModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<MakroXtens />)
  expect(screen.getByRole('figure')).toHaveTextContent(
    'makroXtens extensometer',
  )
  expect(screen.getByRole('figure')).toHaveTextContent(makroXtens.description)
})

test('builds the model where the drawing has it', () => {
  expectModelInside(makroXtens, [261, 461, 637, 742])
})
