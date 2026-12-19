import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { loadCell } from './loadCellModel'

export type LoadCellProps = Omit<PartViewerProps, 'part'>

export function LoadCell(props: LoadCellProps) {
  return <PartViewer {...props} part={loadCell} />
}
