import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { upperGrip } from './upperGripModel'

export type UpperGripProps = Omit<PartViewerProps, 'part'>

export function UpperGrip(props: UpperGripProps) {
  return <PartViewer {...props} part={upperGrip} />
}
