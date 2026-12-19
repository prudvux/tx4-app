import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AppShell } from '.'

describe('AppShell', () => {
  it('renders header, navigation and content in a main landmark', () => {
    render(
      <AppShell
        header={<header>Head</header>}
        navigation={<nav aria-label="Side">Nav</nav>}
        contentLabel="Page"
      >
        Body
      </AppShell>,
    )
    expect(screen.getByText('Head')).toBeTruthy()
    expect(screen.getByRole('navigation', { name: 'Side' })).toBeTruthy()
    expect(screen.getByRole('main', { name: 'Page' }).textContent).toBe('Body')
  })

  it('has no navigation variant without the navigation slot', () => {
    const { container } = render(<AppShell header={<header />}>x</AppShell>)
    expect(container.querySelector('.app-shell--no-nav')).toBeTruthy()
    expect(screen.queryByRole('navigation')).toBeNull()
  })

  it('marks the with-navigation variant and passes props through', () => {
    const { container } = render(
      <AppShell
        header={<header />}
        navigation={<nav />}
        className="x"
        data-testid="shell"
      />,
    )
    const root = container.firstElementChild!
    expect(root.className).toContain('app-shell--with-nav')
    expect(root.className).toContain('x')
    expect(screen.getByTestId('shell')).toBe(root)
  })
})
