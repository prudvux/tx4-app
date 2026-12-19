import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { clipOnExtensometer } from './clipOnExtensometerModel'

export type ClipOnExtensometerProps = Omit<PartViewerProps, 'part'>

export function ClipOnExtensometer(props: ClipOnExtensometerProps) {
  return <PartViewer {...props} part={clipOnExtensometer} />
}
