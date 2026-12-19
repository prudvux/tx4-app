import * as THREE from 'three'
import { createKit } from '@/components/PartViewer'
import { createStudio } from '@/components/PartViewer/studio'
import {
  testingMachine,
  type MachinePartId,
  type MachineStates,
} from '@/components/TestingMachine/testingMachineModel'

/** What the thumbnail zooms in on. */
export type ConfigurationHighlight = MachinePartId | 'testArea'

export type ThumbnailConfig = Pick<
  MachineStates,
  'specimen' | 'loadCell' | 'extensometer'
> & { highlight: ConfigurationHighlight }

/** The whole machine, and the highlighted parts alone, from one camera. */
export type Thumbnail = { backdrop: string; highlight: string }

// Twice the drawn 306 x 204, to stay sharp on dense screens.
const WIDTH = 612
const HEIGHT = 408

/** Which parts keep their colour, what to fit in the picture, and how much. */
export function framing(highlight: ConfigurationHighlight) {
  if (highlight === 'testArea') {
    const parts: MachinePartId[] = [
      'crosshead',
      'loadCell',
      'upperGrip',
      'specimen',
      'lowerGrip',
    ]
    return { solid: parts, frame: parts, padding: 1.55 }
  }
  const frame: MachinePartId[] =
    highlight === 'loadCell'
      ? ['loadCell', 'upperGrip']
      : highlight === 'clipOnExtensometer' ||
          highlight === 'makroXtens' ||
          highlight === 'videoXtens'
        ? ['upperGrip', 'lowerGrip', highlight]
        : [highlight]
  return {
    solid: [highlight],
    frame,
    // makroXtens stands well in front, so perspective already enlarges it.
    padding:
      highlight === 'loadCell' ? 1.8 : highlight === 'makroXtens' ? 1.7 : 1.3,
  }
}

type Studio = {
  renderer: THREE.WebGLRenderer
  scene: THREE.Scene
}

// Browsers allow only a few WebGL contexts, so every card shares one.
let shared: Studio | null | undefined

function studio() {
  if (shared !== undefined) return shared
  try {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(WIDTH, HEIGHT, false)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    shared = { renderer, scene: createStudio(renderer).scene }
  } catch {
    shared = null
  }
  return shared
}

function draw({ renderer, scene }: Studio, config: ThumbnailConfig) {
  const kit = createKit()
  testingMachine({
    specimen: config.specimen,
    loadCell: config.loadCell,
    extensometer: config.extensometer,
    extensometerState: 'linked',
  }).build(kit)
  scene.add(kit.group)

  const meshes = kit.group.children as THREE.Mesh[]
  const { solid, frame, padding } = framing(config.highlight)
  const inSet = (mesh: THREE.Mesh, parts: MachinePartId[]) =>
    parts.includes(mesh.userData.part)

  const box = new THREE.Box3()
  for (const mesh of meshes) {
    if (inSet(mesh, frame)) box.expandByObject(mesh)
  }
  // A part that is not fitted leaves nothing to frame: show the whole machine.
  if (box.isEmpty()) box.setFromObject(kit.group)
  const size = box.getSize(new THREE.Vector3())
  const target = box.getCenter(new THREE.Vector3())

  const camera = new THREE.PerspectiveCamera(28, WIDTH / HEIGHT, 0.1, 200)
  const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  const distance =
    Math.max(size.y / (2 * tan), size.x / (2 * tan * camera.aspect)) * padding
  camera.position.set(target.x, target.y, target.z + distance + size.z / 2)
  camera.lookAt(target)

  const snapshot = () => {
    renderer.render(scene, camera)
    return renderer.domElement.toDataURL('image/png')
  }
  const backdrop = snapshot()
  for (const mesh of meshes) mesh.visible = inSet(mesh, solid)
  const highlight = snapshot()

  scene.remove(kit.group)
  kit.dispose()
  return { backdrop, highlight }
}

const cache = new Map<string, Thumbnail>()

/** `null` where the browser cannot draw in 3D. */
export function renderThumbnail(config: ThumbnailConfig): Thumbnail | null {
  const key = JSON.stringify(config)
  const known = cache.get(key)
  if (known) return known
  const ready = studio()
  if (!ready) return null
  const thumbnail = draw(ready, config)
  cache.set(key, thumbnail)
  return thumbnail
}
