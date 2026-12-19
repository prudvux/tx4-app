import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { remoteControl } from './remoteControlModel'

export type RemoteControlProps = Omit<PartViewerProps, 'part'>

export function RemoteControl(props: RemoteControlProps) {
  return <PartViewer {...props} part={remoteControl} />
}
