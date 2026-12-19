import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { lowerGrip } from './lowerGripModel'

export type LowerGripProps = Omit<PartViewerProps, 'part'>

export function LowerGrip(props: LowerGripProps) {
  return <PartViewer {...props} part={lowerGrip} />
}
