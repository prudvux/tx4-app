import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { controlPanel } from './controlPanelModel'

export type ControlPanelProps = Omit<PartViewerProps, 'part'>

export function ControlPanel(props: ControlPanelProps) {
  return <PartViewer {...props} part={controlPanel} />
}
