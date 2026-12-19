import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { VideoXtens } from './VideoXtens'
import { videoXtens } from './videoXtensModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<VideoXtens />)
  expect(screen.getByRole('figure')).toHaveTextContent(
    'videoXtens extensometer',
  )
  expect(screen.getByRole('figure')).toHaveTextContent(videoXtens.description)
})

test('builds the model where the drawing has it', () => {
  expectModelInside(videoXtens, [241, 573, 637, 711])
})
