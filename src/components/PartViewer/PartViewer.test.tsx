import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { PartViewer } from './PartViewer'

const part = {
  id: 'demo',
  name: 'Demo part',
  description: 'What it does.',
  build: () => {},
}

// jsdom has no WebGL, which is the failure the viewer has to cope with.
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('keeps the name and description when 3D cannot start', () => {
  render(<PartViewer part={part} />)
  expect(screen.getByRole('alert')).toHaveTextContent('needs WebGL')
  expect(screen.getByRole('figure')).toHaveTextContent('Demo part')
  expect(screen.getByRole('figure')).toHaveTextContent('What it does.')
  expect(screen.queryByRole('toolbar')).not.toBeInTheDocument()
})

test('passes native props through', () => {
  render(<PartViewer part={part} className="extra" id="viewer" />)
  expect(screen.getByRole('figure')).toHaveClass('part-viewer', 'extra')
  expect(screen.getByRole('figure')).toHaveAttribute('id', 'viewer')
})
