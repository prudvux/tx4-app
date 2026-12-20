import {
  SpecimenIllustration,
  type SpecimenProps,
} from './SpecimenIllustration'
import { slabViews } from './views/slab'

export type SlabSpecimenProps = SpecimenProps<keyof typeof slabViews>

export function SlabSpecimen({
  view = 'isometric',
  ...props
}: SlabSpecimenProps) {
  return (
    <SpecimenIllustration
      shape="Slab specimen"
      view={view}
      src={slabViews[view]}
      {...props}
    />
  )
}
