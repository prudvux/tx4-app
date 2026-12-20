import {
  SpecimenIllustration,
  type SpecimenProps,
} from './SpecimenIllustration'
import { tubeArcViews } from './views/tube-arc'

export type TubeArcSpecimenProps = SpecimenProps<keyof typeof tubeArcViews>

export function TubeArcSpecimen({
  view = 'isometric',
  ...props
}: TubeArcSpecimenProps) {
  return (
    <SpecimenIllustration
      shape="Tube arc specimen"
      view={view}
      src={tubeArcViews[view]}
      {...props}
    />
  )
}
