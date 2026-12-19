import * as THREE from 'three'

/** Lights and reflections around a part. */
export function createStudio(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene()

  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3d44, 0.45 * Math.PI))
  const key = new THREE.DirectionalLight(0xfff6ea, 0.6 * Math.PI)
  key.position.set(5, 14, 9)
  key.target.position.set(0, 5, 0)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  key.shadow.bias = -0.0004
  key.shadow.normalBias = 0.02
  Object.assign(key.shadow.camera, {
    left: -8,
    right: 8,
    top: 9,
    bottom: -9,
    near: 1,
    far: 32,
  })
  const fill = new THREE.DirectionalLight(0xdde6ff, 0.18 * Math.PI)
  fill.position.set(-8, 3, 4)
  const back = new THREE.DirectionalLight(0xffffff, 0.2 * Math.PI)
  back.position.set(0, 6, -9)
  scene.add(key, key.target, fill, back)

  // Studio surroundings, so that metal and paint have something to reflect.
  const room = new THREE.Scene()
  const softbox = (
    size: [number, number, number],
    position: [number, number, number],
    level: number,
    side: THREE.Side = THREE.FrontSide,
  ) => {
    const material = new THREE.MeshBasicMaterial({ side })
    material.color.setScalar(level)
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material)
    mesh.position.set(...position)
    room.add(mesh)
  }
  softbox([20, 20, 20], [0, 0, 0], 0.32, THREE.BackSide)
  softbox([10, 0.2, 10], [0, 9.6, 0], 2.2)
  softbox([0.2, 12, 4], [-9.6, 1, 3], 1.6)
  softbox([0.2, 12, 2], [9.6, 1, -2], 1.1)
  softbox([6, 6, 0.2], [3, 3, 9.6], 0.9)
  softbox([20, 0.2, 20], [0, -9.6, 0], 0.16)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const environment = pmrem.fromScene(room, 0.04)
  scene.environment = environment.texture
  pmrem.dispose()

  function dispose() {
    environment.dispose()
    key.shadow.map?.dispose()
    room.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose()
        object.material.dispose()
      }
    })
  }

  return { scene, dispose }
}
