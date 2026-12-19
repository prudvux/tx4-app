import type { Kit } from '@/components/PartViewer'

/** A wedge grip. The lower one mirrors the upper about the specimen centre. */
export function buildGrip({ M, box, cyl, bolt }: Kit, end: 'upper' | 'lower') {
  const f = (py: number) => (end === 'upper' ? py : 1288 - py)
  const b = (
    x1: number,
    a: number,
    x2: number,
    c: number,
    d: number,
    z: number,
    material: Parameters<Kit['box']>[6],
  ) => box(x1, Math.min(f(a), f(c)), x2, Math.max(f(a), f(c)), d, z, material)

  // Adapter to the load string
  b(617, 515, 643, 533, 30, 0, M.steelDark)
  cyl(630, f(526), 16, 5, 4, 'z', M.chrome)
  b(621, 533, 639, 546, 22, 0, M.chrome)

  // Jaw bodies, inserts and end plates
  b(586, 545, 624, 606, 52, 0, M.steel)
  b(636, 545, 674, 606, 52, 0, M.steel)
  b(624, 548, 636, 600, 30, -12, M.steelDark)
  b(622, 566, 628, 605, 24, 10, M.dark)
  b(632, 566, 638, 605, 24, 10, M.dark)
  for (const x of [582, 635]) {
    b(x, 541, x + 43, 546, 58, 0, M.chrome)
    b(x, 605, x + 43, 610, 58, 0, M.chrome)
  }

  // Side flange and hex clamping nut
  cyl(581, f(575), 0, 17, 10, 'x', M.chrome)
  cyl(573, f(575), 0, 10, 7, 'x', M.steelDark)
  cyl(660, f(575), 29, 17, 5, 'z', M.steel)
  cyl(660, f(575), 36, 13, 12, 'z', M.chrome, 6)
  cyl(660, f(575), 43, 7, 3, 'z', M.black, 20)
  for (const px of [596, 664]) for (const py of [554, 597]) bolt(px, f(py), 26)

  // Serrated jaw faces
  for (let py = 569; py <= 603; py += 4)
    for (const px of [622, 632]) b(px, py, px + 6, py + 1.6, 2, 22.5, M.steel)
}
