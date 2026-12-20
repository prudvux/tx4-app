import {
  FlatSpecimen,
  flatViews,
  RoundSpecimen,
  roundViews,
  PipeSpecimen,
  pipeViews,
  SlabSpecimen,
  slabViews,
  TubeArcSpecimen,
  tubeArcViews,
  BoardSpecimen,
  boardViews,
  YarnSpecimen,
  yarnViews,
  LProfileSpecimen,
  lProfileViews,
  MeshSpecimen,
  meshViews,
  DirectInputSpecimen,
  directInputViews,
  viewLabels,
  type SpecimenView,
} from '@/components/SpecimenIllustration'
import type { ComponentType } from 'react'
import type { Story } from './story'

function specimenStory<View extends SpecimenView>(
  name: string,
  tag: string,
  Specimen: ComponentType<{ view?: View; size?: number }>,
  views: Record<View, string>,
): Story {
  const options = Object.keys(views)
  return {
    name,
    description: `Drawings of the ${name.toLowerCase()} shape.`,
    controls: {
      view: { type: 'select', initial: 'isometric', options },
      size: { type: 'select', initial: '160', options: ['64', '160', '240'] },
    },
    render: (args) => (
      <Specimen view={args.view as View} size={Number(args.size)} />
    ),
    code: (args) =>
      [
        `<${tag}`,
        args.view !== 'isometric' && `view="${args.view}"`,
        args.size !== '160' && `size={${args.size}}`,
        '/>',
      ]
        .filter(Boolean)
        .join(' '),
    examples: options.map((view) => ({
      name: viewLabels[view as View],
      args: { view, size: '160' },
    })),
  }
}

export const specimenIllustrationStories = {
  'flat-specimen': specimenStory(
    'Flat specimen',
    'FlatSpecimen',
    FlatSpecimen,
    flatViews,
  ),
  'round-specimen': specimenStory(
    'Round specimen',
    'RoundSpecimen',
    RoundSpecimen,
    roundViews,
  ),
  'pipe-specimen': specimenStory(
    'Pipe specimen',
    'PipeSpecimen',
    PipeSpecimen,
    pipeViews,
  ),
  'slab-specimen': specimenStory(
    'Slab specimen',
    'SlabSpecimen',
    SlabSpecimen,
    slabViews,
  ),
  'tube-arc-specimen': specimenStory(
    'Tube arc specimen',
    'TubeArcSpecimen',
    TubeArcSpecimen,
    tubeArcViews,
  ),
  'board-specimen': specimenStory(
    'Board specimen',
    'BoardSpecimen',
    BoardSpecimen,
    boardViews,
  ),
  'yarn-specimen': specimenStory(
    'Yarn specimen',
    'YarnSpecimen',
    YarnSpecimen,
    yarnViews,
  ),
  'l-profile-specimen': specimenStory(
    'L-profile specimen',
    'LProfileSpecimen',
    LProfileSpecimen,
    lProfileViews,
  ),
  'mesh-specimen': specimenStory(
    'Mesh specimen',
    'MeshSpecimen',
    MeshSpecimen,
    meshViews,
  ),
  'direct-input-specimen': specimenStory(
    'Direct input specimen',
    'DirectInputSpecimen',
    DirectInputSpecimen,
    directInputViews,
  ),
}
