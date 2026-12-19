import type { MachinePart } from '@/components/PartViewer'

export const loadFrame: MachinePart = {
  id: 'frame',
  name: 'Load frame',
  description:
    'Two vertical columns and the top beam. It takes the reaction force so the load stays in line with the specimen.',
  build({ M, box, cyl, bolt, groove, label }) {
    // Columns and top beam
    box(437, 62, 510, 783, 70, 0, M.champagne)
    box(750, 62, 773, 783, 40, -22, M.champagne)
    box(773, 62, 803, 783, 70, 0, M.dark)
    box(803, 62, 825, 783, 70, 0, M.champagne)
    box(431, 28, 826, 62, 86, 0, M.dark)
    box(510, 62, 750, 72, 50, 0, M.champagne)
    for (const px of [446, 499, 782, 814]) groove(px, 66, 780, 35)
    for (const z of [-14, 14]) box(824.6, 66, 825.8, 780, 4, z, M.steelDark)
    for (const px of [448, 498, 762, 810]) bolt(px, 45, 43, 6)

    // Red name strip
    box(457, 88, 489, 760, 3, 36.5, M.red)
    label('Z010', {
      px: 473,
      py: 125,
      z: 38.4,
      width: 90,
      height: 30,
      background: '#d20919',
      color: '#ffffff',
    }).rotation.z = Math.PI / 2

    // Bellows over the drive
    box(510, 72, 532, 783, 22, 0, M.black)
    for (let py = 75; py < 778; py += 9)
      box(510, py, 542, py + 5, 32, 4, M.black)

    // Position scale and its travel stops
    box(744, 66, 751, 780, 3, 34, M.steel)
    for (let py = 72; py < 776; py += 11)
      cyl(747.5, py, 35.6, 1.8, 0.6, 'z', M.black, 10)
    for (const py of [195, 640]) {
      cyl(747.5, py, 39, 7, 8, 'z', M.black, 20)
      cyl(747.5, py, 44, 4, 3, 'z', M.dark, 20)
    }
  },
}
