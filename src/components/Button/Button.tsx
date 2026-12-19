import type { ComponentProps, ReactNode } from 'react'
import './Button.css'

type BaseProps = Omit<ComponentProps<'button'>, 'children'> & {
  severity?: 'primary' | 'secondary' | 'tertiary' | 'destructive'
  size?: 'small' | 'medium' | 'large'
}

type TextButtonProps = BaseProps & {
  iconOnly?: false
  children: ReactNode
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  icon?: never
}

/** A round button with no text, so it needs an `aria-label`. */
type IconButtonProps = BaseProps & {
  iconOnly: true
  icon: ReactNode
  'aria-label': string
  children?: never
  leftIcon?: never
  rightIcon?: never
}

export type ButtonProps = TextButtonProps | IconButtonProps

export function Button({
  severity = 'primary',
  size = 'small',
  iconOnly = false,
  icon,
  leftIcon,
  rightIcon,
  children,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = [
    'button',
    `button--${severity}`,
    `button--${size}`,
    iconOnly && 'button--icon-only',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button {...props} type={type} className={classes}>
      {iconOnly ? (
        <span className="button__icon" aria-hidden="true">
          {icon}
        </span>
      ) : (
        <>
          {leftIcon && (
            <span className="button__icon" aria-hidden="true">
              {leftIcon}
            </span>
          )}
          <span className="button__text">{children}</span>
          {rightIcon && (
            <span className="button__icon" aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </>
      )}
    </button>
  )
}
