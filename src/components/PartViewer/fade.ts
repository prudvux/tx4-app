import * as THREE from 'three'

// What a part out of focus looks like.
const ghostColor = new THREE.Color(0x8d9096)
const ghostOpacity = 0.13

/**
 * Takes meshes between their own material and a ghost of it. Each mesh keeps
 * how faded it is (0 to 1), so a change can start from a half-finished one.
 */
export function createFader(meshes: THREE.Mesh[]) {
  for (const mesh of meshes) {
    mesh.userData.material = mesh.material
    mesh.userData.cast = mesh.castShadow
    mesh.userData.fade = 0
  }
  const ghost = new THREE.MeshStandardMaterial({
    color: ghostColor,
    roughness: 1,
    transparent: true,
    opacity: ghostOpacity,
    depthWrite: false,
  })
  // Stand-ins while a change is under way, shared by meshes that look alike.
  const between = new Map<string, THREE.MeshStandardMaterial>()
  const clear = () => {
    between.forEach((material) => material.dispose())
    between.clear()
  }
  // The floor and the like are not parts: they disappear instead.
  const end = (mesh: THREE.Mesh) => (mesh.userData.part ? ghostOpacity : 0)

  return {
    /** Sets where each mesh is heading; `step` then takes it there. */
    aim(isFaded: (part: string | undefined) => boolean) {
      clear()
      for (const mesh of meshes) {
        mesh.userData.from = mesh.userData.fade
        mesh.userData.to = isFaded(mesh.userData.part) ? 1 : 0
        mesh.castShadow = !mesh.userData.to && mesh.userData.cast
      }
    },
    /** `progress` runs from 0 to 1. */
    step(progress: number) {
      for (const mesh of meshes) {
        const { from, to, material: own } = mesh.userData
        const fade: number = from + (to - from) * progress
        mesh.userData.fade = fade
        mesh.visible = fade < 1 || !!mesh.userData.part
        if (fade <= 0) mesh.material = own
        else if (fade >= 1) mesh.material = ghost
        else {
          const key = `${own.uuid}:${from}:${to}:${end(mesh)}`
          let material = between.get(key)
          if (!material) {
            material = own.clone() as THREE.MeshStandardMaterial
            material.transparent = true
            between.set(key, material)
          }
          material.opacity = THREE.MathUtils.lerp(own.opacity, end(mesh), fade)
          material.color?.copy(own.color).lerp(ghostColor, fade)
          material.depthWrite = own.depthWrite && fade < 0.5
          mesh.material = material
        }
      }
    },
    dispose() {
      for (const mesh of meshes) mesh.material = mesh.userData.material
      clear()
      ghost.dispose()
    },
  }
}
