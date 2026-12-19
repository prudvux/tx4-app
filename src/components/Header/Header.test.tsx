import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Breadcrumb } from '@/components/Breadcrumb'
import { Icon } from '@/components/Icon'
import {
  Header,
  HeaderAvatar,
  HeaderDivider,
  HeaderIconButton,
  HeaderLanguage,
  HeaderMenuToggle,
} from '.'

const crumbs = [{ label: 'testXpert' }, { label: 'Level' }]

describe('Header', () => {
  it('is a banner with the default logos', () => {
    render(<Header breadcrumb={<Breadcrumb items={crumbs} />} />)
    expect(screen.getByRole('banner')).toHaveClass('header', 'header--type-1')
    expect(screen.getByRole('img', { name: 'ZwickRoell' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'testXpert' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
  })

  it('puts the organisation logo at the end for type 1, the start for type 2', () => {
    const { rerender } = render(<Header type="type-1" />)
    const logo = () => screen.getByRole('img', { name: 'ZwickRoell' })
    expect(logo().closest('.header__end')).not.toBeNull()
    expect(screen.getByRole('separator')).toBeInTheDocument()

    rerender(
      <Header type="type-2" navigation={<HeaderMenuToggle expanded />} />,
    )
    expect(logo().closest('.header__organisation')).not.toBeNull()
    expect(screen.queryByRole('separator')).not.toBeInTheDocument()
    expect(screen.getByRole('banner')).toHaveClass('header--type-2')
  })

  it('takes its own logos', () => {
    render(<Header brand={<b>Acme</b>} product={<i>Tool</i>} type="type-2" />)
    expect(screen.getByText('Acme')).toBeInTheDocument()
    expect(screen.getByText('Tool')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('shows the utilities in the order given', () => {
    render(
      <Header>
        <HeaderIconButton icon="misc/bell" aria-label="Notifications" />
        <HeaderDivider />
        <HeaderAvatar initials="RS" aria-label="Account" />
      </Header>,
    )
    const names = screen
      .getAllByRole('button')
      .map((button) => button.getAttribute('aria-label'))
    expect(names).toEqual(['Notifications', 'Account'])
  })

  it('passes ref, class and props through', () => {
    const ref = createRef<HTMLElement>()
    render(<Header ref={ref} className="extra" aria-label="Site" />)
    expect(ref.current).toHaveClass('header', 'extra')
    expect(ref.current).toHaveAccessibleName('Site')
  })
})

describe('HeaderIconButton', () => {
  it('is named, clickable and marks an open panel', () => {
    const onClick = vi.fn()
    render(
      <HeaderIconButton
        icon="system/settings"
        aria-label="Settings"
        aria-expanded
        onClick={onClick}
      />,
    )
    const button = screen.getByRole('button', { name: 'Settings' })
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalled()
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button).toHaveAttribute('type', 'button')
  })
})

describe('HeaderMenuToggle', () => {
  it('shows the state of the navigation', () => {
    const { rerender } = render(<HeaderMenuToggle expanded={false} />)
    const button = screen.getByRole('button', { name: 'Navigation' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    const closed = button.innerHTML

    rerender(<HeaderMenuToggle expanded />)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button.innerHTML).not.toBe(closed)
  })
})

describe('HeaderLanguage', () => {
  it('shows the code and flag, and opens a list', () => {
    const { rerender } = render(
      <HeaderLanguage
        code="EN"
        flag={<Icon name="navigation/flag-english" />}
      />,
    )
    const button = screen.getByRole('button', { name: 'EN' })
    expect(button).toHaveAttribute('aria-haspopup', 'listbox')
    const down = button.querySelector('svg:last-child')!.innerHTML

    rerender(<HeaderLanguage code="EN" aria-expanded />)
    expect(button.querySelector('svg:last-child')!.innerHTML).not.toBe(down)
  })
})

describe('HeaderAvatar', () => {
  it('is named by the label, not the initials', () => {
    render(<HeaderAvatar initials="RS" aria-label="Account of Rita" />)
    expect(
      screen.getByRole('button', { name: 'Account of Rita' }),
    ).toHaveTextContent('RS')
  })
})
