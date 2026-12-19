import type { ComponentProps, ReactNode } from 'react'
import { Logo } from '@/components/Logo'
import { HeaderDivider } from './HeaderParts'
import './Header.css'

export type HeaderProps = Omit<ComponentProps<'header'>, 'title'> & {
  /**
   * Type 1 puts the organisation logo at the far right. Type 2 puts it at
   * the left, after the menu toggle.
   */
  type?: 'type-1' | 'type-2'
  /** The organisation's logo. Zwick Roell's by default. */
  brand?: ReactNode
  /** The application's logo or name. testXpert's by default. */
  product?: ReactNode
  /** A `HeaderMenuToggle`, for Type 2. */
  navigation?: ReactNode
  /** A `Breadcrumb`, which takes the space that is left. */
  breadcrumb?: ReactNode
  /** The utilities on the right, in order, with `HeaderDivider` between groups. */
  children?: ReactNode
}

export function Header({
  type = 'type-1',
  brand,
  product,
  navigation,
  breadcrumb,
  children,
  className,
  ...props
}: HeaderProps) {
  const organisation = brand ?? (
    <Logo name="roell-logo" height={30} aria-label="ZwickRoell" />
  )
  const application = product ?? (
    <Logo
      name="testxpert-logo"
      className="header__product-logo"
      height={type === 'type-1' ? 18 : 13}
    />
  )

  return (
    <header
      {...props}
      className={['header', `header--${type}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="header__start">
        {type === 'type-2' && (
          <div className="header__organisation">
            {navigation}
            {organisation}
          </div>
        )}
        <div className="header__product">
          {application}
          {breadcrumb && <div className="header__breadcrumb">{breadcrumb}</div>}
        </div>
      </div>
      <div className="header__end">
        {children}
        {type === 'type-1' && (
          <>
            <HeaderDivider />
            {organisation}
          </>
        )}
      </div>
    </header>
  )
}
