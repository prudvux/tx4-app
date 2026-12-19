import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import { specimen } from './specimenModel'

export type SpecimenProps = Omit<PartViewerProps, 'part'>

export function Specimen(props: SpecimenProps) {
  return <PartViewer {...props} part={specimen} />
}
