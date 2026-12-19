import type { MachinePart } from '@/components/PartViewer'

export const controlPanel: MachinePart = {
  id: 'panel',
  name: 'Control panel',
  description:
    'Side-mounted electronics cabinet with the operating buttons, emergency stop and main switch.',
  build({ M, box, cyl, label }) {
    box(826, 300, 1025, 792, 80, 32, M.champagne) // cabinet
    box(828, 305, 854, 787, 4, 73, M.dark) // button strip
    box(1025, 330, 1058, 772, 56, 22, M.dark) // rear housing
    label('testControl II', {
      px: 1042,
      py: 455,
      z: 50.4,
      width: 190,
      height: 26,
      background: '#45474a',
      color: '#ffffff',
    }).rotation.z = Math.PI / 2
    for (let py = 655; py < 755; py += 11)
      box(1031, py, 1052, py + 5, 1, 50, M.black) // cooling slots

    // Crosshead movement buttons
    for (const py of [425, 451, 477, 514, 540]) {
      cyl(841, py, 76, 10, 3, 'z', M.steel)
      cyl(841, py, 78, 7.5, 3, 'z', M.white)
      box(838, py - 1, 844, py + 1, 1, 80, M.black)
    }
    cyl(841, 575, 76, 2, 2, 'z', M.white, 8)
    for (const py of [610, 636]) {
      cyl(841, py, 76, 10, 3, 'z', M.steel)
      cyl(841, py, 78, 7.5, 4, 'z', M.steelDark)
    }
    // Emergency stop
    cyl(841, 672, 76, 12, 3, 'z', M.yellow)
    cyl(841, 672, 80, 7, 6, 'z', M.red)
    cyl(841, 672, 85, 11, 6, 'z', M.red)
    for (const py of [705, 732]) {
      cyl(841, py, 76, 10, 3, 'z', M.steel)
      cyl(841, py, 78, 7.5, 4, 'z', M.lime)
    }
    cyl(841, 765, 76, 9, 3, 'z', M.steel)
    box(839, 757, 843, 770, 9, 79, M.black)

    // Main switch
    cyl(985, 745, 75, 23, 6, 'z', M.black)
    box(979, 725, 991, 765, 14, 82, M.black)
  },
}
