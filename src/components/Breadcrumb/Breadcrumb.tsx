import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
} from 'react'
import { EllipsisIcon } from './icons'
import './Breadcrumb.css'

export type BreadcrumbItem = {
  label: string
  href?: string
  /** For client-side routing; call `preventDefault` to stop the page load. */
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

export type BreadcrumbProps = Omit<ComponentProps<'nav'>, 'children'> & {
  /** From the top level down. The last one is the current page. */
  items: readonly BreadcrumbItem[]
  /** More items than this are collapsed into "…". At least 2. */
  maxItems?: number
  /** Draws a slash before the first item too. */
  leadingSeparator?: boolean
  overflowLabel?: string
}

export function Breadcrumb({
  items,
  maxItems,
  leadingSeparator = false,
  overflowLabel = 'Show hidden levels',
  className,
  'aria-label': ariaLabel = 'Breadcrumb',
  ...props
}: BreadcrumbProps) {
  const [expanded, setExpanded] = useState(false)
  const list = useRef<HTMLOListElement>(null)

  // Keep the first item and the last ones; hide what is between.
  const max = maxItems === undefined ? items.length : Math.max(maxItems, 2)
  const collapsed = !expanded && items.length > max
  const hidden = collapsed ? items.length - max : -1
  const shown: (number | 'overflow')[] = collapsed
    ? [0, 'overflow', ...items.map((_, i) => i).slice(hidden + 1)]
    : items.map((_, i) => i)

  // The "…" button goes away, so focus moves to the first level it revealed.
  useEffect(() => {
    if (expanded) {
      list.current?.children[1]?.querySelector('a')?.focus()
    }
  }, [expanded])

  return (
    <nav
      {...props}
      className={['breadcrumb', className].filter(Boolean).join(' ')}
      aria-label={ariaLabel}
    >
      <ol className="breadcrumb__list" ref={list}>
        {shown.map((entry, position) => {
          const separator = (position > 0 || leadingSeparator) && (
            <span className="breadcrumb__separator" aria-hidden="true">
              /
            </span>
          )
          if (entry === 'overflow') {
            return (
              <li key="overflow" className="breadcrumb__item">
                {separator}
                <button
                  type="button"
                  className="breadcrumb__overflow"
                  aria-label={overflowLabel}
                  onClick={() => setExpanded(true)}
                >
                  <EllipsisIcon />
                </button>
              </li>
            )
          }
          const { label, href, onClick } = items[entry]
          const current = entry === items.length - 1
          const content = <span className="breadcrumb__text">{label}</span>
          const shared = {
            className: `breadcrumb__level${current ? ' breadcrumb__level--current' : ''}`,
            title: label,
            'aria-current': current ? ('page' as const) : undefined,
          }
          return (
            <li key={entry} className="breadcrumb__item">
              {separator}
              {href === undefined ? (
                <span {...shared}>{content}</span>
              ) : (
                <a {...shared} href={href} onClick={onClick}>
                  {content}
                </a>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
