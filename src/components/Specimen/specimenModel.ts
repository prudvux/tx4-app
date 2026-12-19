import * as THREE from 'three'
import { X, Y, S, type MachinePart } from '@/components/PartViewer'

/** ISO 527-2 type 1A, in millimetres. */
const iso = {
  length: 170,
  endWidth: 20,
  gaugeWidth: 10,
  thickness: 4,
  parallelLength: 80,
  shoulderRadius: 24,
  gaugeLength: 50,
}

export const specimen: MachinePart = {
  id: 'specimen',
  name: 'Specimen',
  description:
    'The sample under test: an ISO 527-2 type 1A dog-bone of moulded plastic, pulled in a tensile test until the end-of-test criterion is reached.',
  build({ M, add, box, label }) {
    // Natural (uncoloured) polymer: not metallic, with the gloss of a mould.
    const plastic = new THREE.MeshPhysicalMaterial({
      color: 0xe4dcc4,
      metalness: 0,
      roughness: 0.45,
      clearcoat: 0.6,
      clearcoatRoughness: 0.25,
    })
    // The model is 1.34 units long, which fixes the scale of everything else.
    const mm = 1.34 / iso.length
    const h = (iso.length / 2) * mm
    const a = (iso.endWidth / 2) * mm
    const n = (iso.gaugeWidth / 2) * mm
    const p = (iso.parallelLength / 2) * mm
    const r = iso.shoulderRadius * mm
    // How far round the shoulder arc runs from the gauge section to the end.
    const sweep = Math.acos((r - (a - n)) / r)
    const shoulderEnd = p + r * Math.sin(sweep)

    const shape = new THREE.Shape()
    shape.moveTo(-a, -h)
    shape.lineTo(a, -h)
    shape.lineTo(a, -shoulderEnd)
    shape.absarc(n + r, -p, r, Math.PI + sweep, Math.PI, true)
    shape.lineTo(n, p)
    shape.absarc(n + r, p, r, Math.PI, Math.PI - sweep, true)
    shape.lineTo(a, h)
    shape.lineTo(-a, h)
    shape.lineTo(-a, shoulderEnd)
    shape.absarc(-n - r, p, r, sweep, 0, true)
    shape.lineTo(-n, -p)
    shape.absarc(-n - r, -p, r, 0, -sweep, true)
    shape.closePath()

    const thickness = iso.thickness * mm
    const bevel = 0.005
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: thickness - 2 * bevel,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelOffset: -bevel,
      bevelSegments: 3,
      curveSegments: 32,
    })
    // The front face stays where the extensometers touch it.
    add(geometry, plastic, X(630), Y(642), S(13) - thickness + bevel)

    // Gauge marks drawn across the parallel section, and the sample number.
    const mark = (iso.gaugeLength / 2) * mm * 100
    const half = n * 100
    for (const py of [642 - mark, 642 + mark])
      box(630 - half, py - 0.4, 630 + half, py + 0.4, 0.2, 13.1, M.black)
    label('01', {
      px: 630,
      py: 642 - h * 100 + 8,
      z: 13.2,
      width: 10,
      height: 7,
      color: '#191b1e',
    })
  },
}
