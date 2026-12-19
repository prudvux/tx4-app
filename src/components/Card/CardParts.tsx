import type { ComponentProps, CSSProperties, ReactNode } from 'react'

const join = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(' ')

export type CardHeaderProps = Omit<ComponentProps<'div'>, 'title'> & {
  /** Heading text (Figma "Headline"). */
  title: ReactNode
  /** Line under the title (Figma "Subhead"). */
  subtitle?: ReactNode
  /** Leading 32px icon. */
  icon?: ReactNode
  /** Trailing actions, such as icon buttons. */
  actions?: ReactNode
  /** Level of the heading element. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
}

/** Figma's Card/Header: icon, title with subtitle, actions. */
export function CardHeader({
  title,
  subtitle,
  icon,
  actions,
  headingLevel = 3,
  className,
  ...props
}: CardHeaderProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <div {...props} className={join('card__header', className)}>
      {icon && <span className="card__header-icon">{icon}</span>}
      <div className="card__header-text">
        <Heading className="card__title">{title}</Heading>
        {subtitle && <p className="card__subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="card__header-actions">{actions}</div>}
    </div>
  )
}

export type CardToolbarProps = ComponentProps<'div'>

/** Figma's Card/Toolbar: a row for tags or small controls under the header. */
export function CardToolbar({ className, ...props }: CardToolbarProps) {
  return <div {...props} className={join('card__toolbar', className)} />
}

export type CardTagProps = Omit<ComponentProps<'button'>, 'type'> & {
  selected?: boolean
}

/**
 * Figma's Slot tag (Default, Selected). With an `onClick` it is a toggle
 * button; without one it is plain text.
 */
export function CardTag({
  selected = false,
  onClick,
  className,
  children,
  ...props
}: CardTagProps) {
  const classes = join(
    'card__tag',
    selected && 'card__tag--selected',
    className,
  )
  if (!onClick) {
    return (
      <span {...(props as ComponentProps<'span'>)} className={classes}>
        {children}
      </span>
    )
  }
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      {...props}
      className={classes}
    >
      {children}
    </button>
  )
}

export type CardStatusProps = Omit<ComponentProps<'span'>, 'children'> & {
  /** `success` is the one drawn in Figma. */
  tone?: 'success' | 'info' | 'warning' | 'danger'
  showDot?: boolean
  children: ReactNode
}

/** Figma's Slot/Status Pill. A static badge, not a tab stop. */
export function CardStatus({
  tone = 'success',
  showDot = true,
  className,
  children,
  ...props
}: CardStatusProps) {
  return (
    <span
      {...props}
      className={join('card__status', `card__status--${tone}`, className)}
    >
      {showDot && <span className="card__status-dot" aria-hidden="true" />}
      {children}
    </span>
  )
}

export type CardImageProps = Omit<ComponentProps<'img'>, 'alt'> & {
  /** Describes the image. Use "" for a decorative one. */
  alt: string
  /** `auto` fills the space it is given. */
  aspectRatio?: 'auto' | '16:9' | '4:3' | '3:2' | '1:1' | '2:3'
}

/** Figma's Card/Image with its aspect ratios. */
export function CardImage({
  aspectRatio = 'auto',
  className,
  style,
  alt,
  ...props
}: CardImageProps) {
  const ratio: CSSProperties =
    aspectRatio === 'auto'
      ? {}
      : { aspectRatio: aspectRatio.replace(':', ' / ') }
  return (
    <div
      className={join('card__image', className)}
      style={{ ...ratio, ...style }}
    >
      <img {...props} alt={alt} />
    </div>
  )
}

export type CardFooterProps = ComponentProps<'div'> & {
  /** Muted text at the start, such as a modified date. */
  metadata?: ReactNode
  /** Buttons at the end. */
  actions?: ReactNode
}

/** Figma's Card/Footer: metadata at the start, actions at the end. */
export function CardFooter({
  metadata,
  actions,
  className,
  ...props
}: CardFooterProps) {
  return (
    <div {...props} className={join('card__footer', className)}>
      {metadata && <div className="card__metadata">{metadata}</div>}
      {actions && <div className="card__footer-actions">{actions}</div>}
    </div>
  )
}
