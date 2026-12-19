import * as THREE from 'three'
import { X, Y, S, type MachinePart } from '@/components/PartViewer'
import { specimen } from '@/components/Specimen'

export const clipOnExtensometer: MachinePart = {
  id: 'extenso',
  name: 'Clip-on extensometer',
  description:
    'Clips directly onto the specimen and measures its strain, independently of crosshead travel.',
  context: [specimen],
  build(kit) {
    const { M, mat, add, box, cyl, bolt } = kit
    const red = mat(0xa3262c, 0.2, 0.48)

    // Sensor housing with a rounded top corner
    const P = (x: number, y: number) =>
      [X(x) - X(694), Y(y) - Y(666)] as [number, number]
    const h = new THREE.Shape()
    h.moveTo(...P(694, 665))
    h.lineTo(...P(694, 617))
    h.quadraticCurveTo(...P(695, 611), ...P(702, 611))
    h.bezierCurveTo(...P(728, 612), ...P(749, 618), ...P(749, 630))
    h.lineTo(...P(749, 660))
    h.quadraticCurveTo(...P(749, 665), ...P(743, 665))
    h.closePath()
    const housing = new THREE.ExtrudeGeometry(h, {
      depth: 0.24,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelOffset: -0.02,
      bevelSegments: 3,
      curveSegments: 24,
    })
    add(housing, red, X(694), Y(666), S(-2))
    for (const px of [710, 731]) bolt(px, 660, 24.5, 2.2)
    box(708, 666, 736, 672, 20, 10, M.black)

    // Two arms, each a pair of guide rods ending in a red clip
    for (const [a, b, mid] of [
      [613, 620, 616.5],
      [668, 674, 671],
    ]) {
      for (const py of [a, b]) cyl(663, py, 19, 1.3, 70, 'x', M.steelDark, 14)
      box(692, a - 3, 699, b + 3, 9, 19, M.chrome)
      box(626, mid - 4.5, 635, mid + 4.5, 9, 19, M.chrome)
      cyl(622.5, mid, 18, 4.6, 7, 'x', red, 24)
      cyl(630, mid, 24, 2, 2, 'z', M.black, 12)
    }

    // Clamp brackets
    box(636, 611, 653, 625, 8, 22, M.black)
    box(652, 621.5, 695, 626, 6, 17, M.black)
    box(649, 625, 654, 643, 6, 22, M.black)
    box(639, 665, 653, 676, 8, 22, M.black)
    box(638.5, 640, 645.5, 667, 7, 23, M.black)
    for (const [px, py] of [
      [640, 615],
      [649, 621],
      [642, 670],
      [649, 670],
    ])
      cyl(px, py, 26.5, 1.6, 1.5, 'z', M.chrome, 12)

    // Gauge-length setting knob and pin
    cyl(630, 641, 20, 5.5, 6, 'z', M.chrome)
    cyl(630, 641, 24, 3, 3, 'z', M.black)
    cyl(642, 641, 20, 1.8, 18, 'x', M.steel, 14)
    cyl(649, 636, 26, 2.2, 7, 'x', M.white, 14)
  },
}
