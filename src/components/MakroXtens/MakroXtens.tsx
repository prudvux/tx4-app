import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { makroXtens } from './makroXtensModel'

export type MakroXtensProps = Omit<PartViewerProps, 'part'>

export function MakroXtens(props: MakroXtensProps) {
  return <PartViewer {...props} part={makroXtens} />
}
