import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { loadFrame } from './loadFrameModel'

export type LoadFrameProps = Omit<PartViewerProps, 'part'>

export function LoadFrame(props: LoadFrameProps) {
  return <PartViewer {...props} part={loadFrame} />
}
