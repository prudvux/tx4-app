import type { ComponentProps, ReactNode } from 'react'
import { Icon, type IconName } from '@/components/Icon'

type ButtonProps = Omit<ComponentProps<'button'>, 'children'>

const join = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(' ')

export type HeaderIconButtonProps = ButtonProps & {
  icon: IconName
  /** Names the button. There is no visible text. */
  'aria-label': string
}

/**
 * Figma's Navigation: a round icon button. Set `aria-expanded` when it opens
 * a panel and it takes the pressed look.
 */
export function HeaderIconButton({
  icon,
  className,
  ...props
}: HeaderIconButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={join('header-icon-button', className)}
    >
      <Icon name={icon} size="large" />
    </button>
  )
}

export type HeaderMenuToggleProps = Omit<
  HeaderIconButtonProps,
  'icon' | 'aria-label'
> & {
  /** Whether the side navigation is open. */
  expanded: boolean
  'aria-label'?: string
}

/** Figma's Menu Collapse / Expand Icon. */
export function HeaderMenuToggle({
  expanded,
  'aria-label': label = 'Navigation',
  className,
  ...props
}: HeaderMenuToggleProps) {
  return (
    <HeaderIconButton
      {...props}
      icon={
        expanded
          ? 'navigation/collapse-navigation'
          : 'navigation/expand-navigation'
      }
      aria-label={label}
      aria-expanded={expanded}
      className={join('header-icon-button--large', className)}
    />
  )
}

export type HeaderLanguageProps = Omit<ButtonProps, 'children'> & {
  /** The short code shown, such as "EN". */
  code: string
  /** A 32px flag. */
  flag?: ReactNode
}

/** Figma's Language code. Set `aria-expanded` when its list is open. */
export function HeaderLanguage({
  code,
  flag,
  className,
  ...props
}: HeaderLanguageProps) {
  const open =
    props['aria-expanded'] === true || props['aria-expanded'] === 'true'
  return (
    <button
      type="button"
      aria-haspopup="listbox"
      {...props}
      className={join('header-language', className)}
    >
      {flag}
      <span className="header-language__code">{code}</span>
      <Icon
        name={open ? 'arrows/chevron-up' : 'arrows/chevron-down'}
        size="small"
      />
    </button>
  )
}

export type HeaderAvatarProps = Omit<ButtonProps, 'children'> & {
  /** One or two letters. */
  initials: string
  /** Names the button, for example "Account of Rita Smith". */
  'aria-label': string
}

/** The signed-in user, as a round badge. */
export function HeaderAvatar({
  initials,
  className,
  ...props
}: HeaderAvatarProps) {
  return (
    <button
      type="button"
      {...props}
      className={join('header-avatar', className)}
    >
      <span aria-hidden>{initials}</span>
    </button>
  )
}

/** A thin vertical line between groups. */
export function HeaderDivider({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      role="separator"
      aria-orientation="vertical"
      {...props}
      className={join('header-divider', className)}
    />
  )
}
