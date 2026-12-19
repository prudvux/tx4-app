import type { ComponentProps, ReactNode } from 'react'
import { Icon, type IconName } from '@/components/Icon'
import './Message.css'

export type MessageSeverity = 'info' | 'alert' | 'error' | 'success'

export type MessageProps = Omit<ComponentProps<'div'>, 'title'> & {
  severity?: MessageSeverity
  title?: string
  /** Replaces the severity icon; `null` removes it. */
  icon?: ReactNode
  /** Announce the message when it appears after the page has loaded. */
  live?: boolean
  /** Shows the close button. The caller removes the message. */
  onClose?: () => void
  closeLabel?: string
  /** The description. */
  children?: ReactNode
}

const icons: Record<MessageSeverity, { name: IconName; label: string }> = {
  info: { name: 'symbols/info-circle', label: 'Information' },
  alert: { name: 'symbols/exclamation-triangle', label: 'Warning' },
  error: { name: 'symbols/exclamation-circle', label: 'Error' },
  success: { name: 'misc/check', label: 'Success' },
}

/** An inline message about what is next to it, in four severities. */
export function Message({
  severity = 'info',
  title,
  icon,
  live = false,
  onClose,
  closeLabel = 'Dismiss',
  className,
  children,
  ...props
}: MessageProps) {
  const urgent = severity === 'error' || severity === 'alert'
  return (
    <div
      role={live ? (urgent ? 'alert' : 'status') : undefined}
      {...props}
      className={['message', `message--${severity}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      {icon !== null && (
        <span className="message__icon">
          {icon ?? (
            // The art has padding: 24px draws the glyph at the design's 16px.
            <Icon
              {...icons[severity]}
              size="medium"
              className="message__glyph"
            />
          )}
        </span>
      )}
      <div className="message__content">
        {title && (
          <p className="message__title" title={title}>
            {title}
          </p>
        )}
        {children && <div className="message__text">{children}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          className="message__close"
          aria-label={closeLabel}
          onClick={onClose}
        >
          <Icon name="general/cancel" size="medium" />
        </button>
      )}
    </div>
  )
}
