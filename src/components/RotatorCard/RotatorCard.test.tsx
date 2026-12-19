import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { RotatorCard } from '@/components/RotatorCard'

describe('RotatorCard', () => {
  it('shows the picture, title, subtitle and tag', () => {
    render(
      <RotatorCard
        title="VideoXtens"
        subtitle="SN 1"
        image="x.png"
        imageAlt="Camera"
        tag={<span>In use</span>}
      />,
    )
    expect(
      screen.getByRole('heading', { level: 3, name: 'VideoXtens' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Camera' })).toHaveAttribute(
      'src',
      'x.png',
    )
    expect(screen.getByText('SN 1')).toBeInTheDocument()
    expect(screen.getByText('In use')).toBeInTheDocument()
  })

  it('applies each variant', () => {
    render(<RotatorCard title="A" image="x.png" />)
    render(<RotatorCard title="B" image="x.png" variant="smaller" />)
    const [first, second] = screen.getAllByRole('article')
    expect(first).toHaveClass('rotator-card--default')
    expect(first).not.toHaveClass('card--dimmed')
    expect(second).toHaveClass('rotator-card--smaller', 'card--dimmed')
  })

  it('is a button only with onSelect, named by the title', () => {
    const onSelect = vi.fn()
    const { rerender } = render(<RotatorCard title="A" image="x.png" />)
    expect(screen.queryByRole('button')).toBeNull()
    rerender(<RotatorCard title="A" image="x.png" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole('button', { name: 'A' }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
