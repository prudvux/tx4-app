import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { baseStand } from './baseStandModel'

export type BaseStandProps = Omit<PartViewerProps, 'part'>

export function BaseStand(props: BaseStandProps) {
  return <PartViewer {...props} part={baseStand} />
}
