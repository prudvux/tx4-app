import {
  SpecimenIllustration,
  type SpecimenProps,
} from './SpecimenIllustration'
import { roundViews } from './views/round'

export type RoundSpecimenProps = SpecimenProps<keyof typeof roundViews>

export function RoundSpecimen({
  view = 'isometric',
  ...props
}: RoundSpecimenProps) {
  return (
    <SpecimenIllustration
      shape="Round specimen"
      view={view}
      src={roundViews[view]}
      {...props}
    />
  )
}
