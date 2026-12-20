import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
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
} from '.'

const specimens = [
  ['Flat', FlatSpecimen, flatViews, 9],
  ['Round', RoundSpecimen, roundViews, 7],
  ['Pipe', PipeSpecimen, pipeViews, 9],
  ['Slab', SlabSpecimen, slabViews, 7],
  ['Tube arc', TubeArcSpecimen, tubeArcViews, 9],
  ['Board', BoardSpecimen, boardViews, 6],
  ['Yarn', YarnSpecimen, yarnViews, 4],
  ['L-profile', LProfileSpecimen, lProfileViews, 5],
  ['Mesh', MeshSpecimen, meshViews, 2],
  ['Direct input', DirectInputSpecimen, directInputViews, 2],
] as const

test.each(specimens)(
  '%s draws each of its views',
  (name, Part, views, count) => {
    const keys = Object.keys(views) as SpecimenView[]
    expect(keys).toHaveLength(count)
    for (const view of keys) {
      const Any = Part as typeof FlatSpecimen
      const { unmount } = render(<Any view={view as 'top'} />)
      expect(
        screen.getByRole('img', {
          name: `${name} specimen, ${viewLabels[view]}`,
        }),
      ).toHaveAttribute('src', views[view as keyof typeof views])
      unmount()
    }
  },
)

test('defaults to the isometric view at 160px', () => {
  render(<FlatSpecimen />)
  const image = screen.getByRole('img', {
    name: 'Flat specimen, isometric view',
  })
  expect(image).toHaveAttribute('width', '160')
  expect(image).toHaveAttribute('height', '160')
})

test('takes a size, a class and its own name', () => {
  render(<FlatSpecimen size={64} className="mine" alt="Chosen shape" />)
  const image = screen.getByRole('img', { name: 'Chosen shape' })
  expect(image).toHaveAttribute('width', '64')
  expect(image).toHaveClass('specimen-illustration', 'mine')
})

test('can be hidden from screen readers', () => {
  render(<FlatSpecimen alt="" />)
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
})
