import * as THREE from 'three'

/**
 * Shapes and materials shared by the machine parts. Positions are given in the
 * pixels of the reference drawing: x to the right, y downwards, z towards you.
 * The colours describe the physical machine, so they are not UI tokens.
 */
export const X = (px: number) => (px - 627) / 100
export const Y = (py: number) => (1200 - py) / 100
export const S = (v: number) => v / 100

export type Axis = 'x' | 'y' | 'z'

export type MachinePart = {
  id: string
  name: string
  description: string
  build: (kit: Kit) => void
  /** Other parts drawn when this one is shown by itself. */
  context?: MachinePart[]
}

export type Kit = ReturnType<typeof createKit>

/** A 2D canvas of the given size, or null where the browser has none. */
function drawing(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  return context ? { canvas, context } : null
}

/** Fine grain of powder-coated paint. */
function grain() {
  const d = drawing(256, 256)
  if (!d) return null
  const image = d.context.createImageData(256, 256)
  for (let i = 0; i < image.data.length; i += 4) {
    const level = 100 + Math.random() * 155
    image.data.set([level, level, level, 255], i)
  }
  d.context.putImageData(image, 0, 0)
  const texture = new THREE.CanvasTexture(d.canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(1.5, 1.5)
  return texture
}

export function createKit() {
  const group = new THREE.Group()

  const mat = (color: number, metalness: number, roughness: number) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness })

  const M = {
    champagne: mat(0xd6cdbb, 0.55, 0.36),
    dark: mat(0x45474a, 0.35, 0.5),
    black: mat(0x191b1e, 0.2, 0.6),
    red: mat(0xd20919, 0.15, 0.45),
    steel: mat(0xb9bdc1, 0.7, 0.35),
    steelDark: mat(0x7d8287, 0.75, 0.35),
    chrome: mat(0xd9dde0, 0.8, 0.22),
    yellow: mat(0xf4c20d, 0.1, 0.5),
    lime: mat(0x9bb56a, 0.1, 0.45),
    white: mat(0xeeeeee, 0, 0.6),
    glass: new THREE.MeshStandardMaterial({
      color: 0xaecbe0,
      roughness: 0.1,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  }
  M.dark.bumpMap = grain()
  M.dark.bumpScale = 0.4

  function add(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
  ) {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.set(x, y, z)
    mesh.castShadow =
      !material.transparent && !(material instanceof THREE.MeshBasicMaterial)
    mesh.receiveShadow = !material.transparent
    group.add(mesh)
    return mesh
  }

  /** A box whose chamfered edges catch the light like machined metal. */
  function chamfered(w: number, h: number, d: number) {
    if (Math.min(w, h, d) < 0.05) return new THREE.BoxGeometry(w, h, d)
    const r = Math.min(0.022, Math.min(w, h, d) * 0.22)
    const x = w / 2 - r
    const y = h / 2 - r
    const shape = new THREE.Shape()
    shape.moveTo(-x, -y)
    shape.lineTo(x, -y)
    shape.lineTo(x, y)
    shape.lineTo(-x, y)
    shape.closePath()
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: d - 2 * r,
      bevelThickness: r,
      bevelSize: r,
      bevelSegments: 1,
    })
    geometry.translate(0, 0, r - d / 2)
    return geometry
  }

  /** A box from a drawing rectangle, with depth `d` and centre `z`. */
  const box = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    d: number,
    z: number,
    material: THREE.Material,
  ) =>
    add(
      chamfered(S(x2 - x1), S(y2 - y1), S(d)),
      material,
      X((x1 + x2) / 2),
      Y((y1 + y2) / 2),
      S(z),
    )

  function cyl(
    px: number,
    py: number,
    z: number,
    radius: number,
    length: number,
    axis: Axis,
    material: THREE.Material,
    segments = 28,
  ) {
    const geometry = new THREE.CylinderGeometry(
      S(radius),
      S(radius),
      S(length),
      segments,
    )
    const mesh = add(geometry, material, X(px), Y(py), S(z))
    if (axis === 'x') mesh.rotation.z = Math.PI / 2
    if (axis === 'z') mesh.rotation.x = Math.PI / 2
    return mesh
  }

  /** Socket-head screw facing the front; `z` is the surface it sits on. */
  function bolt(px: number, py: number, z: number, radius = 4.5) {
    cyl(px, py, z + 1, radius, 2, 'z', M.steel, 20)
    cyl(px, py, z + 2.2, radius * 0.45, 0.6, 'z', M.black, 6)
  }

  /** Slot running down an aluminium profile; `z` is the face it is cut into. */
  const groove = (px: number, y1: number, y2: number, z: number) =>
    box(px - 2, y1, px + 2, y2, 0.8, z, M.steelDark)

  /** Flat printed label, facing the front. */
  function label(
    text: string,
    {
      px,
      py,
      z,
      width,
      height,
      background,
      color,
    }: {
      px: number
      py: number
      z: number
      width: number
      height: number
      /** Left out, only the lettering is printed. */
      background?: string
      color: string
    },
  ) {
    const material = new THREE.MeshBasicMaterial({
      transparent: !background,
    })
    const d = drawing(width * 8, height * 8)
    if (d) {
      const { canvas, context } = d
      if (background) {
        context.fillStyle = background
        context.fillRect(0, 0, canvas.width, canvas.height)
      }
      context.fillStyle = color
      context.font = `500 ${canvas.height * 0.7}px system-ui, sans-serif`
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText(text, canvas.width / 2, canvas.height / 2)
      material.map = new THREE.CanvasTexture(canvas)
      material.map.colorSpace = THREE.SRGBColorSpace
      material.map.anisotropy = 8
    }
    const geometry = new THREE.PlaneGeometry(S(width), S(height))
    const mesh = add(geometry, material, X(px), Y(py), S(z))
    mesh.name = text
    return mesh
  }

  /** Cable or hose through `[x, y, z]` drawing points. */
  function cable(
    points: [number, number, number][],
    radius: number,
    material: THREE.Material = M.black,
  ) {
    const curve = new THREE.CatmullRomCurve3(
      points.map(([x, y, z]) => new THREE.Vector3(X(x), Y(y), S(z))),
    )
    return add(new THREE.TubeGeometry(curve, 48, S(radius), 8, false), material)
  }

  function dispose() {
    group.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose()
        object.material.map?.dispose()
        object.material.dispose()
      }
    })
    M.dark.bumpMap?.dispose()
    Object.values(M).forEach((material) => material.dispose())
  }

  return { group, M, mat, add, box, cyl, bolt, groove, label, cable, dispose }
}
