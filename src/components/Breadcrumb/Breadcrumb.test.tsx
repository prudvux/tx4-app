import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { Breadcrumb } from '@/components/Breadcrumb'

const items = ['Home', 'Projects', 'Steel', 'Series 4', 'Report'].map(
  (label) => ({ label, href: `#${label}` }),
)
const link = (name: string) => screen.queryByRole('link', { name })

describe('Breadcrumb', () => {
  test('is a named navigation list ending in the current page', () => {
    render(<Breadcrumb items={items} />)
    expect(
      screen.getByRole('navigation', { name: 'Breadcrumb' }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
    expect(link('Report')).toHaveAttribute('aria-current', 'page')
    expect(link('Home')).not.toHaveAttribute('aria-current')
  })

  test('puts slashes between items, and before the first when asked', () => {
    const { container, rerender } = render(<Breadcrumb items={items} />)
    const slashes = () =>
      container.querySelectorAll('.breadcrumb__separator').length
    expect(slashes()).toBe(4)
    rerender(<Breadcrumb items={items} leadingSeparator />)
    expect(slashes()).toBe(5)
  })

  test('shows an item without href as text', () => {
    render(<Breadcrumb items={[{ label: 'Home' }, { label: 'Report' }]} />)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByTitle('Report')).toHaveAttribute('aria-current', 'page')
  })

  test('calls the item’s onClick', () => {
    const onClick = vi.fn((event) => event.preventDefault())
    render(
      <Breadcrumb
        items={[{ label: 'Home', href: '/', onClick }, { label: 'Report' }]}
      />,
    )
    fireEvent.click(link('Home')!)
    expect(onClick).toHaveBeenCalledOnce()
  })

  test('collapses the middle and reveals it on request', () => {
    render(<Breadcrumb items={items} maxItems={3} />)
    expect(link('Home')).toBeInTheDocument()
    expect(link('Series 4')).toBeInTheDocument()
    expect(link('Projects')).not.toBeInTheDocument()
    expect(link('Steel')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Show hidden levels' }))
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(link('Projects')).toHaveFocus()
    expect(screen.getAllByRole('link')).toHaveLength(5)
  })

  test('does not collapse a short trail', () => {
    render(<Breadcrumb items={items} maxItems={5} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
