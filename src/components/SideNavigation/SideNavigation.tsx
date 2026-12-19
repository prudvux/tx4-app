import { useState, type ComponentProps } from 'react'
import './SideNavigation.css'
import {
  SideNavigationContext,
  SideNavigationToggle,
} from './SideNavigationParts'

export type SideNavigationProps = Omit<ComponentProps<'nav'>, 'children'> & {
  /** Icon-only (76px) when true; full width (340px) otherwise. */
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  /** Accessible name of the navigation landmark. */
  label?: string
  /** Text of the toggle when expanded. */
  collapseLabel?: string
  /** Name of the toggle when collapsed. */
  expandLabel?: string
  /** `SideNavigationItem`s. */
  children?: React.ReactNode
}

/** Figma's Side Navigation - Level 01 (with Slot): Expand and Collapsed. */
export function SideNavigation({
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  label = 'Main',
  collapseLabel,
  expandLabel,
  children,
  className,
  ...props
}: SideNavigationProps) {
  const [inner, setInner] = useState(defaultCollapsed)
  const isCollapsed = collapsed ?? inner
  const set = (next: boolean) => {
    setInner(next)
    onCollapsedChange?.(next)
  }

  return (
    <SideNavigationContext.Provider
      value={{ collapsed: isCollapsed, expand: () => set(false) }}
    >
      <nav
        aria-label={label}
        {...props}
        className={[
          'side-navigation',
          isCollapsed && 'side-navigation--collapsed',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <ul className="side-navigation__slot">{children}</ul>
        <SideNavigationToggle
          collapsed={isCollapsed}
          label={collapseLabel}
          collapsedLabel={expandLabel}
          onClick={() => set(!isCollapsed)}
        />
      </nav>
    </SideNavigationContext.Provider>
  )
}
