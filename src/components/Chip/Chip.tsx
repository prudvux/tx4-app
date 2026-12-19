import type { ComponentProps, KeyboardEvent, ReactNode } from 'react'
import './Chip.css'

export type ChipProps = ComponentProps<'span'> & {
  size?: 'medium' | 'small'
  /** Shown before the label, unless there is an `image`. */
  icon?: ReactNode
  /** Address of a round picture before the label. It is decorative. */
  image?: string
  /** Adds the remove button. Delete and Backspace on it remove too. */
  onRemove?: () => void
  /** Name of the remove button. Give one when the label is not plain text. */
  removeLabel?: string
}

// The cross as Figma draws it at each size.
const crosses = {
  medium: { viewBox: '0 0 24 24', d: 'M19 5 5 19M19 19 5 5', width: 1.3125 },
  small: { viewBox: '0 0 16 16', d: 'M12 4 4 12M12 12 4 4', width: 1.2 },
}

export function Chip({
  size = 'medium',
  icon,
  image,
  onRemove,
  removeLabel,
  className,
  children,
  ...props
}: ChipProps) {
  const cross = crosses[size]

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Delete' && event.key !== 'Backspace') return
    event.preventDefault()
    onRemove?.()
  }

  return (
    <span
      {...props}
      className={['chip', `chip--${size}`, className].filter(Boolean).join(' ')}
    >
      {image ? (
        <img className="chip__image" src={image} alt="" />
      ) : (
        icon && (
          <span className="chip__icon" aria-hidden="true">
            {icon}
          </span>
        )
      )}
      <span
        className="chip__label"
        // The full text, for when it is cut off.
        title={typeof children === 'string' ? children : undefined}
      >
        {children}
      </span>
      {onRemove && (
        <button
          type="button"
          className="chip__remove"
          aria-label={
            removeLabel ??
            (typeof children === 'string' ? `Remove ${children}` : 'Remove')
          }
          onClick={onRemove}
          onKeyDown={onKeyDown}
        >
          <svg viewBox={cross.viewBox} aria-hidden="true">
            <path d={cross.d} strokeWidth={cross.width} />
          </svg>
        </button>
      )}
    </span>
  )
}
