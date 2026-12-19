import type { ComponentProps, ReactNode } from 'react'
import { DownloadIcon, ExternalIcon } from './icons'
import './Link.css'

export type LinkProps = Omit<ComponentProps<'a'>, 'children'> & {
  children: ReactNode
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
  /** Leaves this site: adds an icon and says so to screen readers. */
  external?: boolean
  /** Shows visited links in purple. Off unless research calls for it. */
  showVisited?: boolean
  /** One line with an ellipsis, for tight spaces such as table cells. */
  truncate?: boolean
  externalLabel?: string
  downloadLabel?: string
}

export function Link({
  children,
  size = 'medium',
  disabled = false,
  external = false,
  showVisited = false,
  truncate = false,
  externalLabel = 'external link',
  downloadLabel = 'download',
  className,
  title,
  href,
  onClick,
  ...props
}: LinkProps) {
  // An empty string is a valid `download`: keep the server's file name.
  const download = props.download !== undefined && props.download !== false
  const classes = [
    'link',
    `link--${size}`,
    showVisited && 'link--visited',
    truncate && 'link--truncate',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <a
      {...props}
      className={classes}
      title={
        title ??
        (truncate && typeof children === 'string' ? children : undefined)
      }
      // Without href it cannot be followed or focused.
      {...(disabled
        ? { role: 'link', 'aria-disabled': true }
        : { href, onClick })}
    >
      <span className="link__text">{children}</span>
      {download ? <DownloadIcon /> : external && <ExternalIcon />}
      {(download || external) && (
        <>
          {' '}
          <span className="link__hint">
            ({download ? downloadLabel : externalLabel})
          </span>
        </>
      )}
    </a>
  )
}
