import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { safetyDoor } from './safetyDoorModel'

export type SafetyDoorProps = Omit<PartViewerProps, 'part'>

export function SafetyDoor(props: SafetyDoorProps) {
  return <PartViewer {...props} part={safetyDoor} />
}
