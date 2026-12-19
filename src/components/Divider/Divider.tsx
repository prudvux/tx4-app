import type { ComponentProps, ReactNode } from 'react'
import './Divider.css'

type BaseProps = ComponentProps<'div'> & {
  /** Figma's Style. */
  lineStyle?: 'solid' | 'dotted'
  /** Decorative icon in the content, before any children. */
  icon?: ReactNode
  /** Text or an action set into the line. */
  children?: ReactNode
}

export type DividerProps = BaseProps &
  (
    | {
        orientation?: 'horizontal'
        /** Where the content sits along the line. */
        contentPosition?: 'left' | 'center' | 'right'
      }
    | {
        orientation: 'vertical'
        contentPosition?: 'top' | 'center' | 'bottom'
      }
  )

const sides = {
  left: 'start',
  top: 'start',
  center: 'center',
  right: 'end',
  bottom: 'end',
}

export function Divider({
  orientation = 'horizontal',
  contentPosition = 'center',
  lineStyle = 'solid',
  icon,
  children,
  className,
  ...props
}: DividerProps) {
  const hasContent = Boolean(icon) || Boolean(children) || children === 0
  const classes = [
    `divider divider--${orientation} divider--${lineStyle}`,
    hasContent && `divider--${sides[contentPosition]}`,
    className,
  ]

  return (
    <div
      // A separator hides what is inside it, so one with content has no role.
      role={hasContent ? undefined : 'separator'}
      aria-orientation={hasContent ? undefined : orientation}
      {...props}
      className={classes.filter(Boolean).join(' ')}
    >
      <span className="divider__line" aria-hidden="true" />
      {hasContent && (
        <>
          <div className="divider__content">
            {icon && (
              <span className="divider__icon" aria-hidden="true">
                {icon}
              </span>
            )}
            {(Boolean(children) || children === 0) && (
              <span className="divider__text">{children}</span>
            )}
          </div>
          <span className="divider__line" aria-hidden="true" />
        </>
      )}
    </div>
  )
}
