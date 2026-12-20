import { fireEvent, render, screen } from '@testing-library/react'
import * as THREE from 'three'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createKit } from '@/components/PartViewer'
import { TestingMachine } from './TestingMachine'
import {
  linkableParts,
  testingMachine,
  unlinkedColour,
  type LinkablePart,
  type MachineStates,
} from './testingMachineModel'

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

const none: MachineStates = {
  specimen: 'absent',
  loadCell: 'absent',
  extensometer: 'none',
  extensometerState: 'linked',
}
const ids = Object.keys(linkableParts) as LinkablePart[]

/** The states with just this one part on the machine. */
const only = (id: LinkablePart, state: 'linked' | 'unlinked') =>
  id === 'specimen' || id === 'loadCell'
    ? { [id]: state }
    : { extensometer: id, extensometerState: state }

function build(states: Partial<MachineStates>) {
  const kit = createKit()
  testingMachine({ ...none, ...states }).build(kit)
  return kit.group
}
const meshes = (group: THREE.Group) => group.children as THREE.Mesh[]
/** How far a mesh's colour is from the pink of the overlay. */
const pinkness = (mesh: THREE.Mesh) => {
  const { r, g, b } = (mesh.material as THREE.MeshStandardMaterial).color
  const pink = new THREE.Color(unlinkedColour)
  return Math.hypot(r - pink.r, g - pink.g, b - pink.b) < 0.3
}

test.each(ids)('%s can be fitted or left off', (id) => {
  expect(build(only(id, 'linked')).children.length).not.toBe(
    build({}).children.length,
  )
  expect(build(only(id, 'linked')).userData.anchors).toEqual({})
})

test.each(ids)('%s is washed pink and anchored when unlinked', (id) => {
  const linked = build(only(id, 'linked'))
  const unlinked = build(only(id, 'unlinked'))
  expect(Object.keys(unlinked.userData.anchors)).toEqual([id])
  expect(meshes(unlinked)).toHaveLength(linked.children.length)
  expect(meshes(unlinked).filter(pinkness).length).toBeGreaterThan(0)
  expect(meshes(linked).filter(pinkness)).toHaveLength(0)
})

test('offers an unlink button for each unlinked part', () => {
  const onUnlinkedClick = vi.fn()
  render(
    <TestingMachine
      specimen="unlinked"
      extensometer="videoXtens"
      extensometerState="unlinked"
      onUnlinkedClick={onUnlinkedClick}
    />,
  )
  expect(screen.getAllByRole('button', { name: /is not linked/ })).toHaveLength(
    2,
  )
  fireEvent.click(
    screen.getByRole('button', {
      name: 'videoXtens extensometer is not linked',
    }),
  )
  expect(onUnlinkedClick).toHaveBeenCalledWith('videoXtens')
})

test('has a name and no unlink button when everything is linked', () => {
  render(<TestingMachine />)
  expect(
    screen.getByRole('figure', { name: 'Universal testing machine' }),
  ).toHaveClass('testing-machine')
  expect(
    screen.queryByRole('button', { name: /is not linked/ }),
  ).not.toBeInTheDocument()
})

const pressed = (name: string) =>
  screen.getByRole('button', { name }).getAttribute('aria-pressed')

test('starts on the full machine and can focus it', () => {
  const onZoomChange = vi.fn()
  render(<TestingMachine onZoomChange={onZoomChange} />)
  expect(pressed('Full Machine')).toBe('true')
  fireEvent.click(screen.getByRole('button', { name: 'Focus Machine' }))
  expect(pressed('Focus Machine')).toBe('true')
  expect(onZoomChange).toHaveBeenCalledWith('focus')
})

test('selecting a part focuses it, and Full Machine clears it', () => {
  const onSelectedChange = vi.fn()
  render(<TestingMachine onSelectedChange={onSelectedChange} />)
  fireEvent.click(screen.getByRole('button', { name: 'Upper grip' }))
  expect(onSelectedChange).toHaveBeenLastCalledWith('upperGrip')
  expect(pressed('Focus Machine')).toBe('true')
  expect(screen.getByRole('status')).toHaveTextContent('Upper grip selected')
  fireEvent.click(screen.getByRole('button', { name: 'Full Machine' }))
  expect(onSelectedChange).toHaveBeenLastCalledWith(null)
  expect(screen.getByRole('status')).toBeEmptyDOMElement()
})

test('only lists parts that are on the machine', () => {
  render(<TestingMachine specimen="absent" extensometer="none" />)
  const list = screen.getByRole('list', { name: 'Machine parts' })
  expect(list).not.toHaveTextContent('Specimen')
  expect(list).not.toHaveTextContent('extensometer')
})

test('follows the zoom and selection it is given', () => {
  const onSelectedChange = vi.fn()
  render(
    <TestingMachine
      zoom="focus"
      selected="crosshead"
      onSelectedChange={onSelectedChange}
    />,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Full Machine' }))
  expect(onSelectedChange).toHaveBeenCalledWith(null)
  expect(pressed('Focus Machine')).toBe('true')
  expect(pressed('Crosshead')).toBe('true')
})

test('names every mesh of a part, for picking and framing', () => {
  const group = build(only('videoXtens', 'linked'))
  const named = new Set(meshes(group).map((mesh) => mesh.userData.part))
  expect(named).toContain('videoXtens')
  expect(named).toContain('loadFrame')
})

test('puts a warning sign beside a part that needs attention', () => {
  render(<TestingMachine extensometer="none" warnings={['loadCell']} />)

  expect(
    screen.getByRole('img', { name: /requires attention/ }),
  ).toBeInTheDocument()
})
