import type { ComponentProps, ReactNode } from 'react'

export type MetricTagTone = 'success' | 'warning' | 'critical' | 'disabled'

export type MetricTagProps = ComponentProps<'span'> & {
  tone?: MetricTagTone
  /** Icon before the text, 16px. */
  icon?: ReactNode
}

/** Figma's Metric Card "tag": a status pill with an icon and a short text. */
export function MetricTag({
  tone = 'success',
  icon,
  className,
  children,
  ...props
}: MetricTagProps) {
  return (
    <span
      {...props}
      className={['metric-tag', `metric-tag--${tone}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      {icon && (
        <span className="metric-tag__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  )
}
