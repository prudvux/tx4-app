import type { MachinePart } from '@/components/PartViewer'

export const loadCell: MachinePart = {
  id: 'loadcell',
  name: 'Load cell',
  description:
    'Force sensor mounted under the crosshead. Tare it (set to zero) before a test.',
  build({ M, box, cyl, cable }) {
    box(586, 484, 674, 494, 66, 0, M.steelDark) // mounting plate
    cyl(630, 502, 0, 34, 17, 'y', M.red, 40)
    cyl(630, 512, 0, 38, 6, 'y', M.steel, 40)
    cyl(666, 502, 10, 5, 10, 'x', M.steel, 16) // signal connector and lead
    cable(
      [
        [670, 502, 10],
        [700, 514, 22],
        [728, 515, 4],
        [742, 500, -20],
        [752, 470, -30],
      ],
      2.2,
    )
  },
}
