import type { MachinePart } from '@/components/PartViewer'
import { buildGrip } from '@/components/UpperGrip'

export const lowerGrip: MachinePart = {
  id: 'lower',
  name: 'Lower grip',
  description:
    'Fixed grip on the machine base that holds the bottom end of the specimen.',
  build(kit) {
    buildGrip(kit, 'lower')
    const { M, box, cyl } = kit
    box(621, 757, 639, 769, 30, 0, M.steelDark)
    cyl(630, 775, 0, 19, 13, 'y', M.steel)
  },
}
