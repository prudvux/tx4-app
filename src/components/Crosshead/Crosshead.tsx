import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { crosshead } from './crossheadModel'

export type CrossheadProps = Omit<PartViewerProps, 'part'>

export function Crosshead(props: CrossheadProps) {
  return <PartViewer {...props} part={crosshead} />
}
