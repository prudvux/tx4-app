import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { ClipOnExtensometer } from './ClipOnExtensometer'
import { clipOnExtensometer } from './clipOnExtensometerModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<ClipOnExtensometer />)
  expect(screen.getByRole('figure')).toHaveTextContent('Clip-on extensometer')
  expect(screen.getByRole('figure')).toHaveTextContent(
    clipOnExtensometer.description,
  )
})

test('builds the model where the drawing has it', () => {
  expectModelInside(clipOnExtensometer, [617, 573, 751, 711])
})
