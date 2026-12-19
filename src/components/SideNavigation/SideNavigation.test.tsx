import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SideNavigation, SideNavigationItem, SideNavigationSubItem } from '.'

const tree = (props = {}) => (
  <SideNavigation label="Product" {...props}>
    <SideNavigationItem
      icon="navigation/testing-system"
      label="Testing"
      selected
    >
      <SideNavigationSubItem label="Printer setup" last />
    </SideNavigationItem>
    <SideNavigationItem
      icon="navigation/user-permisson"
      label="Users"
      href="/users"
    />
  </SideNavigation>
)

describe('SideNavigation', () => {
  it('is a named navigation landmark', () => {
    render(tree())
    expect(screen.getByRole('navigation', { name: 'Product' })).toBeTruthy()
  })

  it('renders links for items with href and marks the selected one', () => {
    render(tree())
    expect(
      screen.getByRole('link', { name: 'Users' }).getAttribute('href'),
    ).toBe('/users')
    expect(
      screen
        .getByRole('button', { name: 'Testing' })
        .getAttribute('aria-expanded'),
    ).toBe('false')
  })

  it('opens and closes the level 2 list', () => {
    const onOpenChange = vi.fn()
    render(
      <SideNavigation>
        <SideNavigationItem
          icon="navigation/testing-system"
          label="Testing"
          onOpenChange={onOpenChange}
        >
          <SideNavigationSubItem label="Printer setup" />
        </SideNavigationItem>
      </SideNavigation>,
    )
    expect(screen.queryByText('Printer setup')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Testing' }))
    expect(screen.getByText('Printer setup')).toBeTruthy()
    expect(
      document.querySelector('[aria-expanded="true"] svg:last-child'),
    ).toBeTruthy()
    expect(onOpenChange).toHaveBeenCalledWith(true)
    fireEvent.click(screen.getByRole('button', { name: 'Testing' }))
    expect(screen.queryByText('Printer setup')).toBeNull()
  })

  it('marks a selected sub item as current', () => {
    render(
      <SideNavigation>
        <SideNavigationItem
          icon="navigation/testing-system"
          label="T"
          defaultOpen
        >
          <SideNavigationSubItem label="Paths" selected href="/p" />
        </SideNavigationItem>
      </SideNavigation>,
    )
    expect(
      screen.getByRole('link', { name: 'Paths' }).getAttribute('aria-current'),
    ).toBe('page')
  })

  it('collapses to icons, keeps the accessible names and notifies', () => {
    const onCollapsedChange = vi.fn()
    function Demo() {
      const [c, setC] = useState(false)
      return tree({
        collapsed: c,
        onCollapsedChange: (v: boolean) => {
          onCollapsedChange(v)
          setC(v)
        },
      })
    }
    const { container } = render(<Demo />)
    fireEvent.click(screen.getByRole('button', { name: 'Collapse' }))
    expect(onCollapsedChange).toHaveBeenCalledWith(true)
    expect(container.querySelector('.side-navigation--collapsed')).toBeTruthy()
    const users = screen.getByRole('link', { name: 'Users' })
    expect(users.textContent).toBe('')
    // Its name shows in a tooltip on hover, and Escape puts it away.
    fireEvent.pointerEnter(users.parentElement!)
    expect(screen.getByRole('tooltip').textContent).toBe('Users')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('tooltip')).toBeNull()
    expect(
      screen.getByRole('button', { name: 'Expand navigation' }),
    ).toBeTruthy()
  })

  it('expands and opens a group when clicked while collapsed', () => {
    render(tree({ defaultCollapsed: true }))
    fireEvent.click(screen.getByRole('button', { name: 'Testing' }))
    expect(screen.getByText('Printer setup')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Collapse' })).toBeTruthy()
  })
})
