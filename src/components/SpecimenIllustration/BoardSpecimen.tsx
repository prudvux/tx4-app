import {
  SpecimenIllustration,
  type SpecimenProps,
} from './SpecimenIllustration'
import { boardViews } from './views/board'

export type BoardSpecimenProps = SpecimenProps<keyof typeof boardViews>

export function BoardSpecimen({
  view = 'isometric',
  ...props
}: BoardSpecimenProps) {
  return (
    <SpecimenIllustration
      shape="Board specimen"
      view={view}
      src={boardViews[view]}
      {...props}
    />
  )
}
