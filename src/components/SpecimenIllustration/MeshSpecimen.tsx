import {
  SpecimenIllustration,
  type SpecimenProps,
} from './SpecimenIllustration'
import { meshViews } from './views/mesh'

export type MeshSpecimenProps = SpecimenProps<keyof typeof meshViews>

export function MeshSpecimen({
  view = 'isometric',
  ...props
}: MeshSpecimenProps) {
  return (
    <SpecimenIllustration
      shape="Mesh specimen"
      view={view}
      src={meshViews[view]}
      {...props}
    />
  )
}
