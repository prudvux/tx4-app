import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { Specimen } from './Specimen'
import { specimen } from './specimenModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<Specimen />)
  expect(screen.getByRole('figure')).toHaveTextContent('Specimen')
  expect(screen.getByRole('figure')).toHaveTextContent(specimen.description)
})

test('builds the model where the drawing has it', () => {
  expectModelInside(specimen, [621, 575, 639, 709])
})
