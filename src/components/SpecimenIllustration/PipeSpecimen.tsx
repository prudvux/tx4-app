import {
  SpecimenIllustration,
  type SpecimenProps,
} from './SpecimenIllustration'
import { pipeViews } from './views/pipe'

export type PipeSpecimenProps = SpecimenProps<keyof typeof pipeViews>

export function PipeSpecimen({
  view = 'isometric',
  ...props
}: PipeSpecimenProps) {
  return (
    <SpecimenIllustration
      shape="Pipe specimen"
      view={view}
      src={pipeViews[view]}
      {...props}
    />
  )
}
