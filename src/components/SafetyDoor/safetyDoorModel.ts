import type { MachinePart } from '@/components/PartViewer'

export const safetyDoor: MachinePart = {
  id: 'guard',
  name: 'Safety door',
  description:
    'Hinged guard that closes off the test area while a test runs. Shown here swung open to the left.',
  build({ M, box, cyl, bolt, groove }) {
    box(278, 55, 312, 788, 34, 34, M.champagne) // upright
    box(276, 53, 314, 61, 38, 34, M.dark)
    box(276, 782, 314, 790, 38, 34, M.dark)
    box(312, 63, 432, 86, 22, 34, M.dark) // arms
    box(312, 759, 432, 783, 22, 34, M.dark)
    for (const [x1, y1, x2, y2] of [
      [430, 63, 505, 87],
      [433, 759, 505, 783],
    ]) {
      box(x1, y1, x2, y2, 14, 45, M.dark)
      for (const px of [x1 + 11, x2 - 18])
        cyl(px, (y1 + y2) / 2, 53, 5, 3, 'z', M.chrome, 16)
    }
    box(312, 86, 432, 759, 3, 34, M.glass)
    groove(295, 62, 780, 51)
    for (const py of [130, 700]) {
      cyl(434, py, 45, 6, 44, 'y', M.steel, 20) // hinges
      cyl(434, py, 45, 7, 3, 'y', M.black, 20)
    }
    for (const py of [70, 775])
      for (const px of [288, 302]) bolt(px, py, 53, 3.5)
  },
}
