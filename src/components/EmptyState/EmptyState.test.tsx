import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { EmptyState } from '.'

describe('EmptyState', () => {
  it('applies the type and size', () => {
    const { container, rerender } = render(<EmptyState />)
    const root = container.firstElementChild!
    expect(root.className).toContain('empty-state--empty')
    expect(root.className).toContain('empty-state--full')
    rerender(<EmptyState type="error" size="card" />)
    expect(root.className).toContain('empty-state--error')
    expect(root.className).toContain('empty-state--card')
  })

  it('uses the Figma wording for each type', () => {
    const { rerender } = render(<EmptyState type="zero" />)
    expect(screen.getByRole('heading').textContent).toBe(
      'No data has been created yet',
    )
    rerender(<EmptyState type="empty" />)
    expect(screen.getByRole('heading').textContent).toBe('No Results found')
  })

  it('lets the caller replace the wording and set the heading level', () => {
    render(
      <EmptyState
        title="Nothing here"
        description="Try later"
        headingLevel={3}
      />,
    )
    expect(screen.getByRole('heading', { level: 3 }).textContent).toBe(
      'Nothing here',
    )
    expect(screen.getByText('Try later')).toBeTruthy()
  })

  it('announces loading politely and marks it busy', () => {
    render(<EmptyState type="loading" />)
    const status = screen.getByRole('status')
    expect(status.getAttribute('aria-busy')).toBe('true')
  })

  it('announces an error as an alert', () => {
    render(<EmptyState type="error" />)
    expect(screen.getByRole('alert')).toBeTruthy()
  })

  it('has no live role for empty and zero', () => {
    render(<EmptyState type="zero" />)
    expect(screen.queryByRole('alert')).toBeNull()
    expect(screen.queryByRole('status')).toBeNull()
  })

  it('plays the Figma video for zero, empty and error, muted and looping', () => {
    const { container, rerender } = render(<EmptyState type="zero" />)
    for (const type of ['zero', 'empty', 'error'] as const) {
      rerender(<EmptyState type={type} />)
      const video = container.querySelector('.empty-state__art video')!
      expect(video).toBeTruthy()
      expect(video.hasAttribute('autoplay')).toBe(true)
      expect(video.hasAttribute('loop')).toBe(true)
      expect((video as HTMLVideoElement).muted).toBe(true)
    }
  })

  it('draws loading as a still image with the dots video over it', () => {
    const { container } = render(<EmptyState type="loading" />)
    expect(container.querySelector('.empty-state__art-still img')).toBeTruthy()
    expect(container.querySelector('.empty-state__art-dots video')).toBeTruthy()
  })

  it('hides the picture from screen readers', () => {
    const { container } = render(<EmptyState type="empty" />)
    expect(
      container.querySelector('.empty-state__art')!.getAttribute('aria-hidden'),
    ).toBe('true')
  })

  it('replaces the illustration, or hides it with null', () => {
    const { container, rerender } = render(
      <EmptyState illustration={<svg data-testid="mine" />} />,
    )
    expect(screen.getByTestId('mine')).toBeTruthy()
    expect(container.querySelector('video')).toBeNull()
    rerender(<EmptyState illustration={null} />)
    expect(container.querySelector('.empty-state__illustration')).toBeNull()
  })

  it('renders the action slot only when given', () => {
    const { container, rerender } = render(<EmptyState />)
    expect(container.querySelector('.empty-state__action')).toBeNull()
    rerender(<EmptyState action={<button>Open Filters</button>} />)
    expect(screen.getByRole('button', { name: 'Open Filters' })).toBeTruthy()
  })

  it('passes other props and className through', () => {
    const { container } = render(
      <EmptyState className="mine" aria-label="Results" data-x="1" />,
    )
    const root = container.firstElementChild!
    expect(root.className).toContain('mine')
    expect(root.getAttribute('data-x')).toBe('1')
  })
})
