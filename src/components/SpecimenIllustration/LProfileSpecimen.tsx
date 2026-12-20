import {
  SpecimenIllustration,
  type SpecimenProps,
} from './SpecimenIllustration'
import { lProfileViews } from './views/l-profile'

export type LProfileSpecimenProps = SpecimenProps<keyof typeof lProfileViews>

export function LProfileSpecimen({
  view = 'isometric',
  ...props
}: LProfileSpecimenProps) {
  return (
    <SpecimenIllustration
      shape="L-profile specimen"
      view={view}
      src={lProfileViews[view]}
      {...props}
    />
  )
}
