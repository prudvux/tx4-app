import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TestCard } from './TestCard'
import { testTypeLabels, type TestType } from './testTypes'

const series = {
  variant: 'series',
  testType: 'tensile',
  title: 'Tensile series',
  date: 'Yesterday',
  author: 'You',
  specimenCount: 4,
} as const

const curveOf = (container: HTMLElement) =>
  container.querySelector('.test-card__curve')?.getAttribute('d')

describe('TestCard', () => {
  it('add: the whole card is one button', () => {
    const onClick = vi.fn()
    render(
      <TestCard
        variant="add"
        title="Create New Test Series"
        description="Run tests"
        onClick={onClick}
      />,
    )
    fireEvent.click(
      screen.getByRole('button', { name: 'Create New Test Series' }),
    )
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('series: shows meta, count, graph and badge', () => {
    render(<TestCard {...series} />)
    expect(
      screen.getByRole('heading', { name: 'Tensile series' }),
    ).toBeVisible()
    expect(screen.getByText('4 Specimen')).toBeVisible()
    expect(screen.getByText('Yesterday')).toBeVisible()
    expect(
      screen.getByRole('img', { name: 'Stress–strain graph, tensile test' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Test series' })).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('opens and shows more actions independently', () => {
    const onOpen = vi.fn()
    const onMore = vi.fn()
    render(<TestCard {...series} onOpen={onOpen} onMore={onMore} />)
    fireEvent.click(
      screen.getByRole('button', { name: 'More actions for Tensile series' }),
    )
    expect(onMore).toHaveBeenCalledOnce()
    expect(onOpen).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Open Tensile series' }))
    expect(onOpen).toHaveBeenCalledOnce()
  })

  it('draws a different graph per test type and for measured data', () => {
    const paths = (['tensile', 'compression', 'flexure'] as const).map(
      (testType) => {
        const view = render(<TestCard {...series} testType={testType} />)
        const d = curveOf(view.container)
        view.unmount()
        return d
      },
    )
    expect(new Set(paths).size).toBe(3)

    const { container } = render(
      <TestCard
        {...series}
        curve={[
          { strain: 0, stress: 0 },
          { strain: 1, stress: 40 },
          { strain: 2, stress: 20 },
        ]}
      />,
    )
    expect(curveOf(container)).toBe('M22 167L132 94L242 130.5')
  })

  it('draws only the axes when there are too few points', () => {
    const { container } = render(<TestCard {...series} curve={[]} />)
    expect(curveOf(container)).toBeUndefined()
    expect(container.querySelector('.test-card__axes')).toBeInTheDocument()
  })

  it('program: shows the specimen drawing and standard', () => {
    const { container } = render(
      <TestCard
        variant="program"
        testType="tensile"
        title="Plastics"
        standard="ISO 527-2 (2019)"
        date="15 Nov"
        author="R. Steiger"
      />,
    )
    expect(screen.getByText('ISO 527-2 (2019)')).toBeVisible()
    expect(screen.getByText('R. Steiger')).toBeVisible()
    expect(
      screen.getByRole('img', { name: 'Specimen, tensile test' }),
    ).toBeInTheDocument()
    expect(container.firstChild).toHaveClass('test-card--tensile')
  })

  it('ZwickRoell program: own badge, name and lock', () => {
    render(
      <TestCard
        variant="program"
        source="zwickroell"
        locked
        testType="compression"
        title="Compression"
        standard="ISO 604"
      />,
    )
    expect(screen.getByText('ZwickRoell')).toBeVisible()
    expect(
      screen.getByRole('img', { name: 'ZwickRoell test program' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Locked' })).toBeInTheDocument()
  })
})

describe('TestCard test types and appearances', () => {
  const types = Object.keys(testTypeLabels) as TestType[]

  it.each(types)('draws the specimen, graph and inset for %s', (testType) => {
    const name = testTypeLabels[testType].toLowerCase()
    const program = render(
      <TestCard
        variant="program"
        testType={testType}
        title="Program"
        standard="ISO"
        date="Today"
        author="You"
      />,
    )
    const drawing = screen.getByRole('img', { name: `Specimen, ${name} test` })
    expect(drawing.querySelectorAll('path, rect').length).toBeGreaterThan(1)
    program.unmount()

    const { container } = render(<TestCard {...series} testType={testType} />)
    expect(curveOf(container)).toBeTruthy()
    expect(
      container.querySelector('.test-card__inset svg')?.childElementCount,
    ).toBeGreaterThan(0)
  })

  it('is tinted by default, with no label on the picture', () => {
    const { container } = render(<TestCard {...series} />)
    expect(container.querySelector('article')).toHaveClass('test-card--tinted')
    expect(screen.queryByText('Tensile')).not.toBeInTheDocument()
  })

  it('tagged names the test on the picture', () => {
    const { container } = render(
      <TestCard {...series} testType="shear-strength" appearance="tagged" />,
    )
    expect(container.querySelector('article')).toHaveClass('test-card--tagged')
    expect(screen.getByText('Shear Strength')).toBeVisible()
  })

  it('draws a measured curve instead of the typical one', () => {
    const { container } = render(
      <TestCard
        {...series}
        curve={[
          { strain: 0, stress: 0 },
          { strain: 1, stress: 1 },
        ]}
      />,
    )
    expect(curveOf(container)).toBe('M22 167L242 94')
  })
})
