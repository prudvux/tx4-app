import {
  SpecimenIllustration,
  type SpecimenProps,
} from './SpecimenIllustration'
import { yarnViews } from './views/yarn'

export type YarnSpecimenProps = SpecimenProps<keyof typeof yarnViews>

export function YarnSpecimen({
  view = 'isometric',
  ...props
}: YarnSpecimenProps) {
  return (
    <SpecimenIllustration
      shape="Yarn specimen"
      view={view}
      src={yarnViews[view]}
      {...props}
    />
  )
}
