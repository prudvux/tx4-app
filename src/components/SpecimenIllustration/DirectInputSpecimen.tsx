import {
  SpecimenIllustration,
  type SpecimenProps,
} from './SpecimenIllustration'
import { directInputViews } from './views/direct-input'

export type DirectInputSpecimenProps = SpecimenProps<
  keyof typeof directInputViews
>

export function DirectInputSpecimen({
  view = 'isometric',
  ...props
}: DirectInputSpecimenProps) {
  return (
    <SpecimenIllustration
      shape="Direct input specimen"
      view={view}
      src={directInputViews[view]}
      {...props}
    />
  )
}
