import { type ComponentProps, type ReactNode } from 'react'
import './LiveValue.css'

export type LiveValueStatus = 'default' | 'warning' | 'danger'

const statusText: Record<Exclude<LiveValueStatus, 'default'>, string> = {
  warning: 'Warning',
  danger: 'Danger',
}

export type LiveValueProps = Omit<
  ComponentProps<'div'>,
  'children' | 'role' | 'aria-label'
> & {
  /** Name of the measured value, such as "Force". */
  label: string
  /** The formatted reading. The caller formats and rounds it. */
  value: ReactNode
  /** Unit shown beside the value. Always shown: a bare number is never rendered. */
  unit: string
  /** Spoken form of the unit, such as "newtons" for "N". Defaults to `unit`. */
  unitLabel?: string
  /** `warning` and `danger` are the out-of-range alert looks. */
  status?: LiveValueStatus
}

/**
 * Figma's Live Value Display (atomic card): one label, one value, one unit.
 * Reads as one name, "Force, 663,829 newtons"; only a change of status is
 * announced (politely), never each new value.
 */
export function LiveValue({
  label,
  value,
  unit,
  unitLabel,
  status = 'default',
  className,
  ...props
}: LiveValueProps) {
  const spoken = `${label}, ${typeof value === 'string' || typeof value === 'number' ? value : ''} ${unitLabel ?? unit}`
  return (
    <div
      {...props}
      role="group"
      aria-label={spoken.trim()}
      data-status={status}
      className={['live-value', `live-value--${status}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="live-value__label" aria-hidden="true">
        {label}
      </span>
      <span className="live-value__reading" aria-hidden="true">
        <span className="live-value__value">{value}</span>
        <span className="live-value__unit">{unit}</span>
      </span>
      {/* Not colour alone: the state is also written, and announced when it changes. */}
      <span className="live-value__status" role="status">
        {status === 'default' ? '' : statusText[status]}
      </span>
    </div>
  )
}
