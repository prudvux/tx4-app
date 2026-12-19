import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { Crosshead } from './Crosshead'
import { crosshead } from './crossheadModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<Crosshead />)
  expect(screen.getByRole('figure')).toHaveTextContent('Crosshead')
  expect(screen.getByRole('figure')).toHaveTextContent(crosshead.description)
})

test('builds the model where the drawing has it', () => {
  expectModelInside(crosshead, [506, 438, 778, 492])
})
