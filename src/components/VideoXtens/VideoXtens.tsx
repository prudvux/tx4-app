import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { videoXtens } from './videoXtensModel'

export type VideoXtensProps = Omit<PartViewerProps, 'part'>

export function VideoXtens(props: VideoXtensProps) {
  return <PartViewer {...props} part={videoXtens} />
}
