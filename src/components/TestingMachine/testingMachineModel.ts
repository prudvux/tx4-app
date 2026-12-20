import * as THREE from 'three'
import { baseStand } from '@/components/BaseStand'
import { clipOnExtensometer } from '@/components/ClipOnExtensometer'
import { controlPanel } from '@/components/ControlPanel'
import { crosshead } from '@/components/Crosshead'
import { loadCell } from '@/components/LoadCell'
import { loadFrame } from '@/components/LoadFrame'
import { lowerGrip } from '@/components/LowerGrip'
import { makroXtens } from '@/components/MakroXtens'
import { S, X, Y, type Kit, type MachinePart } from '@/components/PartViewer'
import { remoteControl } from '@/components/RemoteControl'
import { safetyDoor } from '@/components/SafetyDoor'
import { specimen } from '@/components/Specimen'
import { upperGrip } from '@/components/UpperGrip'
import { videoXtens } from '@/components/VideoXtens'

/** `absent` leaves the part off; `unlinked` shows it washed in pink. */
export type PartState = 'linked' | 'unlinked' | 'absent'

export const linkableParts = {
  specimen,
  loadCell,
  clipOnExtensometer,
  makroXtens,
  videoXtens,
}

export type LinkablePart = keyof typeof linkableParts

export type Extensometer = 'clipOnExtensometer' | 'makroXtens' | 'videoXtens'

/** Only one extensometer can be fitted at a time, or none. */
export type MachineStates = {
  specimen: PartState
  loadCell: PartState
  extensometer: Extensometer | 'none'
  extensometerState: Exclude<PartState, 'absent'>
}

// Sampled from the design's overlay; it colours the 3D model, not the UI.
export const unlinkedColour = 0xd68bdd

export const fixedParts = {
  loadFrame,
  crosshead,
  upperGrip,
  lowerGrip,
  remoteControl,
  controlPanel,
  safetyDoor,
  baseStand,
}

export type MachinePartId = keyof typeof fixedParts | LinkablePart

export const allParts: Record<MachinePartId, MachinePart> = {
  ...fixedParts,
  ...linkableParts,
}

/** Records which part the meshes added since `first` belong to. */
function nameMeshes(group: THREE.Group, first: number, part: MachinePartId) {
  for (const mesh of group.children.slice(first)) mesh.userData.part = part
}

/** Where each unlink button sits, in drawing px: beside the part's own body. */
const buttonAt: Record<LinkablePart, [number, number]> = {
  specimen: [636, 590],
  loadCell: [668, 500],
  clipOnExtensometer: [749, 638],
  makroXtens: [482, 500],
  videoXtens: [382, 621],
}

/** Washes the meshes pink, keeping some of their shading and detail. */
function tint(meshes: THREE.Mesh[]) {
  const pink = new THREE.Color(unlinkedColour)
  for (const mesh of meshes) {
    const material = (mesh.material as THREE.MeshStandardMaterial).clone()
    material.color.lerp(pink, 0.75)
    if (material.emissive) {
      material.emissive.copy(pink)
      material.emissiveIntensity = 0.22
      material.metalness = 0.1
    }
    mesh.material = material
  }
}

/** Soft contact shadow under the feet. */
function floorShadow({ add }: Kit) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const context = canvas.getContext('2d')
  if (!context) return
  const fade = context.createRadialGradient(128, 128, 0, 128, 128, 128)
  fade.addColorStop(0, 'rgba(25, 27, 30, 0.22)')
  fade.addColorStop(1, 'rgba(25, 27, 30, 0)')
  context.fillStyle = fade
  context.fillRect(0, 0, 256, 256)
  const material = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(canvas),
    transparent: true,
    depthWrite: false,
  })
  const floor = add(new THREE.PlaneGeometry(8, 3.4), material, 0.1, Y(1228))
  floor.rotation.x = -Math.PI / 2
}

export function testingMachine(
  states: MachineStates,
  /** Parts that get an anchor for a warning sign, as `<id>:warning`. */
  warnings: readonly LinkablePart[] = [],
): MachinePart {
  return {
    id: 'machine',
    name: 'Universal testing machine',
    description: 'The assembled machine.',
    build(kit) {
      const { group, M, cyl } = kit
      const anchors: Record<string, THREE.Vector3> = {}
      group.userData.anchors = anchors
      for (const [id, part] of Object.entries(fixedParts)) {
        const first = group.children.length
        part.build(kit)
        nameMeshes(group, first, id as MachinePartId)
      }
      floorShadow(kit)

      /** Adds a linkable part, moved by drawing px to where it mounts. */
      const attach = (
        id: LinkablePart,
        state: PartState,
        dz = 0,
        extra?: () => void,
      ) => {
        if (state === 'absent') return
        const first = group.children.length
        linkableParts[id].build(kit)
        const meshes = group.children.slice(first) as THREE.Mesh[]
        for (const mesh of meshes) {
          mesh.position.z += S(dz)
        }
        const before = group.children.length
        extra?.()
        meshes.push(...(group.children.slice(before) as THREE.Mesh[]))
        nameMeshes(group, first, id)
        const warned = warnings.includes(id)
        if (state !== 'unlinked' && !warned) return
        if (state === 'unlinked') tint(meshes)
        const bounds = new THREE.Box3()
        meshes.forEach((mesh) => bounds.expandByObject(mesh))
        const [px, py] = buttonAt[id]
        // At the front of the part, so perspective keeps the button on it.
        if (state === 'unlinked') {
          anchors[id] = new THREE.Vector3(X(px), Y(py), bounds.max.z)
        }
        // A warning goes on the other side of the machine's centre line (630).
        if (warned) {
          anchors[`${id}:warning`] = new THREE.Vector3(
            X(1230 - px),
            Y(py),
            bounds.max.z,
          )
        }
      }

      attach('specimen', states.specimen)
      attach('loadCell', states.loadCell)
      // Without a load cell a plain adapter carries the upper grip.
      if (states.loadCell === 'absent') {
        cyl(630, 500, 0, 11, 30, 'y', M.steel)
        nameMeshes(group, group.children.length - 1, 'upperGrip')
      }

      const { extensometer, extensometerState: state } = states
      if (extensometer === 'clipOnExtensometer') attach(extensometer, state)
      // Both side-mounted sensors stand in front of the column and door.
      if (extensometer === 'videoXtens') attach(extensometer, state, 45)
      if (extensometer === 'makroXtens')
        attach(extensometer, state, 42, () => {
          // Knife edges reach back from the arms to the specimen.
          for (const py of [623, 661])
            cyl(633, py, 34, 0.7, 42, 'z', M.steelDark, 10)
        })
    },
  }
}

/** The names of the parts, for places outside the view. */
export const machinePartNames = Object.fromEntries(
  Object.entries(allParts).map(([id, part]) => [id, part.name]),
) as Record<MachinePartId, string>
