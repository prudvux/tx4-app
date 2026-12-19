import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { RemoteControl } from './RemoteControl'
import { remoteControl } from './remoteControlModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<RemoteControl />)
  expect(screen.getByRole('figure')).toHaveTextContent('Remote control')
  expect(screen.getByRole('figure')).toHaveTextContent(
    remoteControl.description,
  )
})

test('builds the model where the drawing has it', () => {
  expectModelInside(remoteControl, [764, 280, 860, 505])
})
