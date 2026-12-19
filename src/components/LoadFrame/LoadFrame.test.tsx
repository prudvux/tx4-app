import { render, screen } from '@testing-library/react'
import * as THREE from 'three'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createKit } from '@/components/PartViewer'
import { LoadFrame } from './LoadFrame'
import { loadFrame } from './loadFrameModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

test('shows its name and what it does', () => {
  render(<LoadFrame />)
  expect(screen.getByRole('figure')).toHaveTextContent('Load frame')
  expect(screen.getByRole('figure')).toHaveTextContent('reaction force')
})

test('builds the columns, top beam and name strip', () => {
  const kit = createKit()
  loadFrame.build(kit)
  const bounds = new THREE.Box3().setFromObject(kit.group)
  const size = bounds.getSize(new THREE.Vector3())
  // Drawing px 431–826 wide and 28–783 high.
  expect(size.x).toBeCloseTo(3.95, 1)
  expect(size.y).toBeCloseTo(7.55, 1)
  expect(kit.group.getObjectByName('Z010')).toBeDefined()
  kit.dispose()
})
