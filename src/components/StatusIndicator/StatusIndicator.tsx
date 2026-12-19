import type { ComponentProps } from 'react'
import { Icon } from '@/components/Icon'
import './StatusIndicator.css'

type BaseProps = {
  status: 'online' | 'warning' | 'offline'
  /** Spoken name. Say what is online or offline, such as "Server offline". */
  label?: string
}

export type StatusIndicatorProps = BaseProps &
  (
    | (Omit<ComponentProps<'span'>, 'children' | 'onClick'> & {
        onClick?: undefined
      })
    // With `onClick` it is a button.
    | (Omit<ComponentProps<'button'>, 'children' | 'onClick'> & {
        onClick: NonNullable<ComponentProps<'button'>['onClick']>
      })
  )

const names = { online: 'Online', warning: 'Warning', offline: 'Offline' }

function art(status: BaseProps['status']) {
  if (status === 'online') return <Icon name="misc/check" size="large" />
  if (status === 'warning') {
    return <Icon name="navigation/system-warning" size="large" />
  }
  // As drawn, the offline sign grows on hover.
  return (
    <>
      <Icon
        name="misc/ban"
        size="medium"
        className="status-indicator__resting"
      />
      <Icon
        name="misc/ban"
        size="large"
        className="status-indicator__hovered"
      />
    </>
  )
}

export function StatusIndicator(props: StatusIndicatorProps) {
  const { status, label = names[status], className } = props
  const classes = ['status-indicator', `status-indicator--${status}`, className]
    .filter(Boolean)
    .join(' ')

  if (props.onClick) {
    const { status: _s, label: _l, className: _c, ...rest } = props
    return (
      <button type="button" aria-label={label} {...rest} className={classes}>
        {art(status)}
      </button>
    )
  }

  const { status: _s, label: _l, className: _c, onClick: _o, ...rest } = props
  return (
    <span role="img" aria-label={label} {...rest} className={classes}>
      {art(status)}
    </span>
  )
}
