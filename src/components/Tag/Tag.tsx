import type { ComponentProps, ReactNode } from 'react'
import './Tag.css'

export type TagProps = Omit<ComponentProps<'span'>, 'color'> & {
  /** Tells categories apart. It does not carry a status by itself. */
  color?:
    'orange' | 'blue' | 'cyan' | 'pink' | 'purple' | 'red' | 'neutral' | 'green'
  size?: 'regular' | 'large'
  /** Decorative icon before the text. */
  icon?: ReactNode
  /** The visible text of the tag. */
  children: ReactNode
}

export function Tag({
  color = 'orange',
  size = 'regular',
  icon,
  className,
  children,
  ...props
}: TagProps) {
  const classes = [`tag tag--${color} tag--${size}`, className]
  return (
    <span {...props} className={classes.filter(Boolean).join(' ')}>
      {icon && (
        <span className="tag__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span
        className="tag__text"
        // The full text, for when it is cut off.
        title={typeof children === 'string' ? children : undefined}
      >
        {children}
      </span>
    </span>
  )
}
