import {
  SpecimenIllustration,
  type SpecimenProps,
} from './SpecimenIllustration'
import { flatViews } from './views/flat'

export type FlatSpecimenProps = SpecimenProps<keyof typeof flatViews>

export function FlatSpecimen({
  view = 'isometric',
  ...props
}: FlatSpecimenProps) {
  return (
    <SpecimenIllustration
      shape="Flat specimen"
      view={view}
      src={flatViews[view]}
      {...props}
    />
  )
}
