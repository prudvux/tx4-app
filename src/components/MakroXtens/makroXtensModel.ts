import * as THREE from 'three'
import { X, Y, S, type MachinePart } from '@/components/PartViewer'
import { specimen } from '@/components/Specimen'

export const makroXtens: MachinePart = {
  id: 'makroxtens',
  name: 'makroXtens extensometer',
  description:
    'Sensor arms reach out from a side-mounted housing and touch the specimen with two knife edges to measure its strain directly.',
  context: [specimen],
  build(kit) {
    const { mat, add, box, cyl, bolt, label, M } = kit
    const housing = mat(0xaaa69c, 0.45, 0.45)
    const nickel = mat(0x8f8b84, 0.7, 0.38)

    // Housing, with the name on its black end
    box(317, 463, 482, 740, 70, 8, housing)
    box(263, 463, 317, 740, 71, 8, M.black)
    label('makroXtens', {
      px: 290,
      py: 558,
      z: 44,
      width: 150,
      height: 38,
      color: '#b4b6b8',
    }).rotation.z = Math.PI / 2

    // Mounting plate the arms slide out of
    box(481, 582, 488, 700, 34, 10, nickel)
    for (const py of [589, 694]) cyl(490, py, 18, 2.8, 7, 'x', M.steel, 16)

    /**
     * One sensor arm along `axis`. `outward` is -1 for the upper arm and 1 for
     * the lower, which mirrors the clamp block.
     */
    const arm = (axis: number, edge: number, outward: -1 | 1) => {
      // Guide rod with its return spring
      cyl(511, axis, 10, 3, 48, 'x', M.steelDark, 16)
      for (let px = 491; px <= 533; px += 4.2)
        cyl(px, axis, 10, 8, 2, 'x', M.steel, 24)
      cyl(538, axis, 10, 9, 8, 'x', nickel, 24)

      // Angled clamp block
      const P = (x: number, y: number) =>
        [X(x), Y(axis + y * outward)] as [number, number]
      const shape = new THREE.Shape()
      shape.moveTo(...P(534, -13))
      shape.lineTo(...P(549, -13))
      shape.lineTo(...P(549, -15))
      shape.lineTo(...P(575, -15))
      shape.lineTo(...P(575, -10))
      shape.lineTo(...P(565, 6))
      shape.lineTo(...P(542, 6))
      shape.lineTo(...P(542, 5))
      shape.lineTo(...P(534, 5))
      shape.closePath()
      const block = new THREE.ExtrudeGeometry(shape, {
        depth: S(10),
        bevelThickness: 0.01,
        bevelSize: 0.008,
        bevelOffset: -0.008,
        bevelSegments: 1,
      })
      add(block, nickel, 0, 0, S(5))
      for (const [px, dy] of [
        [554, 2],
        [554, -5],
        [554, -11],
        [570, -10],
      ])
        bolt(px, axis + dy * outward, 15, 2.2)

      // Link and knife edge
      const centre = edge + outward * 0.4
      box(575, centre - 2.6, 617, centre + 2.6, 4, 12, nickel)
      for (const px of [579, 613]) bolt(px, centre, 14, 1.6)
      cyl(625.5, edge, 13, 0.7, 17, 'x', M.steelDark, 10)
    }
    arm(610, 623, -1)
    arm(673.5, 661, 1)
  },
}
