import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { expectModelInside } from '@/test/machinePart'
import { ControlPanel } from './ControlPanel'
import { controlPanel } from './controlPanelModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<ControlPanel />)
  expect(screen.getByRole('figure')).toHaveTextContent('Control panel')
  expect(screen.getByRole('figure')).toHaveTextContent(controlPanel.description)
})

test('builds the model where the drawing has it', () => {
  expectModelInside(controlPanel, [826, 298, 1060, 794])
})
