import type { ComponentProps, ReactNode } from 'react'
import './Card.css'

export type CardProps = Omit<ComponentProps<'article'>, 'children'> & {
  /** Where the media slot sits; `vertical` stacks everything. */
  direction?: 'vertical' | 'left-horizontal' | 'right-horizontal'
  /** A `CardHeader`. */
  header?: ReactNode
  /** A `CardFooter`. */
  footer?: ReactNode
  /** Image beside the content in the horizontal directions. */
  media?: ReactNode
  /** The 4px accent strip along the leading edge. */
  colorStrip?: boolean
  /** Selected look; set it together with `select` for a selectable card. */
  selected?: boolean
  /** Dimmed look (half opacity) for cards that are not the focus. */
  dimmed?: boolean
  /**
   * Makes the whole card a selectable button. The card is not itself a
   * button, so buttons and links inside keep working.
   */
  select?: { label: string; onSelect: () => void }
  /** The content. */
  children?: ReactNode
}

/**
 * Figma's Card: header, content slot, footer and an optional media slot,
 * in a vertical or horizontal direction.
 */
export function Card({
  direction = 'vertical',
  header,
  footer,
  media,
  colorStrip = true,
  selected = false,
  dimmed = false,
  select,
  children,
  className,
  ...props
}: CardProps) {
  const classes = [
    'card',
    `card--${direction}`,
    selected && 'card--selected',
    dimmed && 'card--dimmed',
    select && 'card--selectable',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const horizontal = direction !== 'vertical'
  const mediaSlot =
    horizontal && media ? <div className="card__media">{media}</div> : null

  return (
    <article {...props} className={classes}>
      {select && (
        <button
          type="button"
          className="card__select"
          aria-pressed={selected}
          aria-label={select.label}
          onClick={select.onSelect}
        />
      )}
      {colorStrip && <div className="card__strip" aria-hidden="true" />}
      {direction === 'left-horizontal' && mediaSlot}
      <div className="card__main">
        {header}
        <div className="card__body">{children}</div>
        {footer}
      </div>
      {direction === 'right-horizontal' && mediaSlot}
    </article>
  )
}
