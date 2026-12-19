import * as THREE from 'three'
import { X, Y, S, type MachinePart } from '@/components/PartViewer'

export const crosshead: MachinePart = {
  id: 'crosshead',
  name: 'Crosshead',
  description:
    'The moving beam that applies tension or compression to the specimen through the load string.',
  build({ M, add, box, cyl, bolt }) {
    box(508, 445, 752, 485, 76, 0, M.dark) // beam
    box(748, 455, 771, 483, 36, 24, M.steelDark)

    // Warning triangle
    const triangle = new THREE.Shape()
    triangle.moveTo(-0.14, -0.1)
    triangle.lineTo(0.14, -0.1)
    triangle.lineTo(0, 0.14)
    triangle.closePath()
    add(new THREE.ShapeGeometry(triangle), M.yellow, X(629), Y(466), S(38.6))
    box(627.5, 460, 630.5, 470, 1, 39, M.black)
    box(627.5, 472, 630.5, 475, 1, 39, M.black)

    for (const px of [519, 541, 719, 741])
      for (const py of [455, 475]) bolt(px, py, 38)
    for (const py of [443, 487]) cyl(761, py, 6, 15, 8, 'y', M.steel) // drive nut
  },
}
