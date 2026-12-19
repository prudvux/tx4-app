import type { MachinePart } from '@/components/PartViewer'
import { buildGrip } from './buildGrip'

export const upperGrip: MachinePart = {
  id: 'upper',
  name: 'Upper grip',
  description:
    'Clamps the top end of the specimen and passes the force on to the load cell.',
  build(kit) {
    buildGrip(kit, 'upper')
  },
}
