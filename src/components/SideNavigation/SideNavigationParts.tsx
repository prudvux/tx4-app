import {
  createContext,
  useContext,
  useId,
  useState,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from 'react'
import { Icon, type IconName } from '@/components/Icon'
import { Tooltip } from '@/components/Tooltip'

const join = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(' ')

/** Lets items know whether the navigation is collapsed. */
export const SideNavigationContext = createContext<{
  collapsed: boolean
  expand: () => void
}>({ collapsed: false, expand: () => {} })

/** Places the fixed tooltip beside the middle of what it names. */
function place(element: HTMLElement) {
  const { right, top, height } = element.getBoundingClientRect()
  element.style.setProperty('--side-navigation-tip-x', `${right}px`)
  element.style.setProperty('--side-navigation-tip-y', `${top + height / 2}px`)
}

/**
 * The name of an icon-only control in the collapsed navigation, on hover and
 * focus. It renders its child alone in looks when the navigation is expanded,
 * and stays mounted so that the child keeps focus across the change.
 */
export function SideNavigationTooltip({
  label,
  disabled = false,
  children,
}: {
  label: string
  /** Keeps the tooltip away, as when a menu is open from the control. */
  disabled?: boolean
  children: ReactElement<{ 'aria-describedby'?: string }>
}) {
  const { collapsed } = useContext(SideNavigationContext)
  return (
    <Tooltip
      className="side-navigation__tooltip"
      text={collapsed ? label : null}
      open={collapsed && !disabled ? undefined : false}
      onPointerEnter={(event) => place(event.currentTarget)}
      onFocus={(event) => place(event.currentTarget)}
    >
      {children}
    </Tooltip>
  )
}

type ItemOwnProps = {
  /** Visible label. Stays the accessible name when collapsed. */
  label: string
  selected?: boolean
}

export type SideNavigationItemProps = ItemOwnProps &
  Omit<ComponentProps<'li'>, 'children' | 'onToggle'> & {
    icon: IconName
    href?: string
    open?: boolean
    defaultOpen?: boolean
    onOpenChange?: (open: boolean) => void
    /** Level 2 items. */
    children?: ReactNode
  }

/** Figma's Side Navigation - Level 01 (list items), with the level 2 slot. */
export function SideNavigationItem({
  icon,
  label,
  selected,
  href,
  open,
  defaultOpen = false,
  onOpenChange,
  children,
  className,
  ...props
}: SideNavigationItemProps) {
  const { collapsed, expand } = useContext(SideNavigationContext)
  const [innerOpen, setInnerOpen] = useState(defaultOpen)
  const listId = useId()
  const hasChildren = children != null && children !== false
  const isOpen = open ?? innerOpen
  const showOpen = hasChildren && isOpen && !collapsed

  const toggle = () => {
    if (collapsed) {
      expand()
      if (!isOpen) {
        setInnerOpen(true)
        onOpenChange?.(true)
      }
      return
    }
    setInnerOpen(!isOpen)
    onOpenChange?.(!isOpen)
  }

  const content = (
    <>
      <span className="side-navigation__icon">
        <Icon name={icon} size="large" />
      </span>
      {!collapsed && (
        <span className="side-navigation__text">
          <span className="side-navigation__label">{label}</span>
          {hasChildren && (
            <Icon
              name={showOpen ? 'arrows/chevron-up' : 'arrows/chevron-down'}
              size="medium"
            />
          )}
        </span>
      )}
    </>
  )
  const rowClass = join(
    'side-navigation__row',
    selected && 'side-navigation__row--selected',
  )

  return (
    <li
      {...props}
      className={join(
        'side-navigation__item',
        collapsed && 'side-navigation__item--collapsed',
        className,
      )}
    >
      <SideNavigationTooltip label={label}>
        {hasChildren ? (
          <button
            type="button"
            className={rowClass}
            aria-label={collapsed ? label : undefined}
            aria-expanded={showOpen}
            aria-controls={showOpen ? listId : undefined}
            onClick={toggle}
          >
            {content}
          </button>
        ) : href ? (
          <a
            href={href}
            className={rowClass}
            aria-label={collapsed ? label : undefined}
            aria-current={selected ? 'page' : undefined}
          >
            {content}
          </a>
        ) : (
          <button
            type="button"
            className={rowClass}
            aria-label={collapsed ? label : undefined}
            aria-current={selected ? 'page' : undefined}
          >
            {content}
          </button>
        )}
      </SideNavigationTooltip>
      {showOpen && (
        <ul id={listId} className="side-navigation__sub-list">
          {children}
        </ul>
      )}
    </li>
  )
}

export type SideNavigationSubItemProps = ItemOwnProps &
  Omit<ComponentProps<'li'>, 'children'> & {
    href?: string
    /** The last item of a list: the connector stops at its row. */
    last?: boolean
    onClick?: ComponentProps<'button'>['onClick']
  }

/** Figma's Side Navigation - Level 02 (list items). */
export function SideNavigationSubItem({
  label,
  selected,
  href,
  last,
  onClick,
  className,
  ...props
}: SideNavigationSubItemProps) {
  const rowClass = join(
    'side-navigation__sub-row',
    selected && 'side-navigation__sub-row--selected',
  )
  return (
    <li
      {...props}
      className={join(
        'side-navigation__sub-item',
        last && 'side-navigation__sub-item--last',
        className,
      )}
    >
      {href ? (
        <a
          href={href}
          className={rowClass}
          aria-current={selected ? 'page' : undefined}
        >
          <span className="side-navigation__sub-label">{label}</span>
        </a>
      ) : (
        <button
          type="button"
          className={rowClass}
          aria-current={selected ? 'page' : undefined}
          onClick={onClick}
        >
          <span className="side-navigation__sub-label">{label}</span>
        </button>
      )}
    </li>
  )
}

export type SideNavigationToggleProps = Omit<
  ComponentProps<'button'>,
  'children'
> & {
  collapsed: boolean
  /** Text shown when the navigation is expanded. */
  label?: string
  /** Name used when the navigation is collapsed. */
  collapsedLabel?: string
}

/**
 * Panel icons drawn in Figma for this toggle (Phosphor layout-right/left);
 * the icon set has no matching glyph. Collapse shows a left chevron.
 */
function PanelIcon({ collapsed }: { collapsed: boolean }) {
  const pane = collapsed
    ? 'M1.78 1.78h8v23.11h-8z'
    : 'M1.78 1.78h15.11v23.11H1.78z'
  const divider = collapsed ? 'M9.33 1.33v24' : 'M17.33 1.33v24'
  const chevron = collapsed
    ? 'M15.44 9.44 19 13l-3.56 3.56'
    : 'M11.56 16.56 8 13l3.56-3.56'
  return (
    <svg
      width={32}
      height={32}
      viewBox="-2.67 -2.67 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={pane} fill="var(--surface-navigation-pressed)" />
      <rect
        x="1.33"
        y="1.33"
        width="24"
        height="24"
        rx="6.4"
        stroke="currentColor"
        strokeWidth="1.33"
      />
      <path
        d={divider + chevron}
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Figma's Level 01 Expanded / Collapsed toggle row. */
export function SideNavigationToggle({
  collapsed,
  label = 'Collapse',
  collapsedLabel = 'Expand navigation',
  className,
  ...props
}: SideNavigationToggleProps) {
  return (
    <SideNavigationTooltip label={collapsedLabel}>
      <button
        type="button"
        aria-label={collapsed ? collapsedLabel : undefined}
        aria-expanded={!collapsed}
        {...props}
        className={join(
          'side-navigation__row',
          'side-navigation__toggle',
          className,
        )}
      >
        <span className="side-navigation__icon">
          <PanelIcon collapsed={collapsed} />
        </span>
        {!collapsed && (
          <span className="side-navigation__text">
            <span className="side-navigation__label">{label}</span>
          </span>
        )}
      </button>
    </SideNavigationTooltip>
  )
}
