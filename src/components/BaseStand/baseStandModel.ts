import * as THREE from 'three'
import { X, Y, type MachinePart } from '@/components/PartViewer'

export const baseStand: MachinePart = {
  id: 'base',
  name: 'Base and stand',
  description:
    'Lower platen beams, support legs and levelling feet that carry the frame at a comfortable working height.',
  build({ M, add, box, cyl, bolt, groove }) {
    box(438, 783, 822, 813, 92, 0, M.dark)
    box(438, 815, 822, 845, 80, 0, M.dark)
    box(438, 813, 822, 815, 70, 0, M.steelDark)

    /** Long wedge-shaped foot, drawn as a side profile of depth and height. */
    const foot = (cx: number) => {
      const s = new THREE.Shape()
      s.moveTo(-1.25, 0)
      s.lineTo(1.6, 0)
      s.lineTo(1.6, 0.2)
      s.lineTo(0.2, 0.48)
      s.lineTo(-0.55, 0.48)
      s.lineTo(-1.25, 0.2)
      s.closePath()
      const geometry = new THREE.ExtrudeGeometry(s, {
        depth: 0.66,
        bevelThickness: 0.03,
        bevelSize: 0.025,
        bevelOffset: -0.025,
        bevelSegments: 2,
      })
      const mesh = add(geometry, M.dark, X(cx) + 0.33, Y(1227) + 0.025, 0)
      mesh.rotation.y = -Math.PI / 2
      cyl(cx, 1202, 128, 13, 4, 'y', M.black, 24)
    }

    for (const [x1, x2] of [
      [398, 446],
      [815, 863],
    ]) {
      box(x1, 318, x2, 1180, 56, -16, M.champagne)
      box(x1 - 1, 303, x2 + 1, 318, 58, -16, M.dark)
      for (const px of [x1 + 12, x2 - 12]) groove(px, 320, 1176, 12)
      for (const z of [-32, 0])
        box(x2 - 0.2, 320, x2 + 0.8, 1176, 4, z, M.steelDark)
      foot((x1 + x2) / 2)
    }
    for (const px of [452, 520, 740, 808])
      for (const py of [798, 830]) bolt(px, py, py < 815 ? 46 : 40, 5)
  },
}
