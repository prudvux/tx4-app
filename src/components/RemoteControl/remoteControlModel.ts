import * as THREE from 'three'
import { X, Y, S, type MachinePart } from '@/components/PartViewer'

export const remoteControl: MachinePart = {
  id: 'remote',
  name: 'Remote control',
  description:
    'Handheld unit for jogging the crosshead and starting or stopping machine movements close to the test area.',
  build({ M, add, box, cyl, cable, label }) {
    // Contoured body: wide at the screen, narrow at the waist.
    const P = (x: number, y: number) =>
      [X(x) - X(796), Y(y) - Y(368)] as [number, number]
    const handset = (
      half: number,
      depth: number,
      z: number,
      material: THREE.Material,
    ) => {
      const k = half / 27
      const inset = 27 - half
      const s = new THREE.Shape()
      s.moveTo(...P(796 - 24 * k, 292 + inset))
      s.quadraticCurveTo(
        ...P(796, 283 + inset),
        ...P(796 + 24 * k, 292 + inset),
      )
      s.bezierCurveTo(
        ...P(796 + 31 * k, 330),
        ...P(796 + 15 * k, 365),
        ...P(796 + 22 * k, 405),
      )
      s.quadraticCurveTo(
        ...P(796 + 29 * k, 448 - inset),
        ...P(796, 449 - inset),
      )
      s.quadraticCurveTo(
        ...P(796 - 29 * k, 448 - inset),
        ...P(796 - 22 * k, 405),
      )
      s.bezierCurveTo(
        ...P(796 - 15 * k, 365),
        ...P(796 - 31 * k, 330),
        ...P(796 - 24 * k, 292 + inset),
      )
      const geometry = new THREE.ExtrudeGeometry(s, {
        depth: S(depth),
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 2,
        curveSegments: 20,
      })
      add(geometry, material, X(796), Y(368), S(z))
    }

    box(778, 330, 814, 420, 14, 40, M.dark) // holder
    handset(29, 14, 45, M.black)
    handset(24, 3, 61, M.steel)

    // Screen
    box(779, 299, 813, 344, 2, 66, M.black)
    label('Zero force', {
      px: 796,
      py: 321.5,
      z: 67.2,
      width: 29,
      height: 8,
      background: '#8fa3b3',
      color: '#191b1e',
    })

    // Keys, jog pad, stop key and emergency stop
    for (const px of [783, 791, 801, 809])
      cyl(px, 352, 66, 3, 2, 'z', M.white, 12)
    cyl(796, 377, 66, 15, 3, 'z', M.white)
    cyl(796, 377, 68, 6, 3, 'z', M.steelDark)
    for (const [dx, dy] of [
      [0, -11],
      [0, 11],
      [-11, 0],
      [11, 0],
    ])
      cyl(796 + dx, 377 + dy, 68, 2.2, 2, 'z', M.black, 10)
    box(784, 399, 808, 410, 3, 66, M.red)
    cyl(796, 429, 66, 14, 3, 'z', M.yellow)
    cyl(796, 429, 71, 10, 8, 'z', M.red)

    cable(
      [
        [796, 450, 45],
        [802, 486, 55],
        [822, 500, 62],
        [846, 478, 66],
        [854, 455, 60],
      ],
      3,
    )
  },
}
