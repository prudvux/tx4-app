import * as THREE from 'three'
import { X, Y, S, type MachinePart } from '@/components/PartViewer'
import { specimen } from '@/components/Specimen'

export const videoXtens: MachinePart = {
  id: 'videoxtens',
  name: 'videoXtens extensometer',
  description:
    'Video camera that measures the strain of the specimen optically, without touching it.',
  context: [specimen],
  build(kit) {
    const { mat, add, box, cyl, label, M } = kit
    const casing = mat(0xcfc8b6, 0.65, 0.34)
    const hood = mat(0x2b2f36, 0.35, 0.42)

    /** A silhouette seen from the front, `depth` deep around the specimen. */
    const slab = (
      shape: THREE.Shape,
      depth: number,
      bevel: number,
      material: THREE.Material,
    ) => {
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: S(depth) - 2 * bevel,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelOffset: -bevel,
        bevelSegments: 4,
        curveSegments: 32,
      })
      add(geometry, material, 0, 0, S(10 - depth / 2) + bevel)
    }
    const P = (x: number, y: number) => [X(x), Y(y)] as [number, number]

    // Camera body with cooling ribs and its name
    const body = new THREE.Shape()
    body.moveTo(...P(243, 598))
    body.quadraticCurveTo(...P(243, 593), ...P(250, 593))
    body.lineTo(...P(345, 593))
    body.lineTo(...P(345, 652))
    body.lineTo(...P(250, 652))
    body.quadraticCurveTo(...P(243, 652), ...P(243, 647))
    body.closePath()
    slab(body, 48, 0.07, casing)
    for (const py of [616, 622, 628])
      box(250, py, 322, py + 2, 1, 34.2, M.white)
    label('videoXtens', {
      px: 265,
      py: 640,
      z: 34.6,
      width: 38,
      height: 10,
      color: '#45474a',
    })

    // Pointed hood
    const nose = new THREE.Shape()
    nose.moveTo(...P(303, 621))
    nose.bezierCurveTo(...P(322, 596), ...P(338, 584), ...P(366, 584))
    nose.lineTo(...P(366, 661))
    nose.bezierCurveTo(...P(340, 661), ...P(320, 649), ...P(303, 621))
    slab(nose, 60, 0.08, hood)

    // Front bezel and the lens, facing the specimen
    box(364, 585, 376, 661, 56, 10, M.dark)
    box(375, 590, 378, 656, 48, 10, M.black)
    cyl(379, 622, 10, 19, 5, 'x', M.black, 40)
    cyl(382, 622, 10, 12, 2, 'x', M.steelDark, 40)
    cyl(383.5, 622, 10, 8, 1.5, 'x', M.black, 40)
    box(368, 615, 372, 628, 1, 38.4, M.black) // latch
  },
}
