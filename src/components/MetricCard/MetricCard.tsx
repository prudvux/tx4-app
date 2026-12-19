import type { ComponentProps, ReactNode } from 'react'
import { Button } from '@/components/Button'
import { Card, CardFooter } from '@/components/Card'
import { Icon } from '@/components/Icon'
import { MetricTag, type MetricTagTone } from './MetricTag'
import { Sparkline } from './Sparkline'
import './MetricCard.css'

export type MetricCardType = 'default' | 'warning' | 'critical'

export type MetricCardProps = Omit<ComponentProps<'article'>, 'title'> & {
  /** Colour of the strip, the trend line and the marker. */
  type?: MetricCardType
  title: string
  headingLevel?: 2 | 3 | 4
  /** The number with its unit, for example "2,000kw". */
  value?: ReactNode
  /** Text under the number. */
  subtitle?: ReactNode
  /** Text of the status tag. */
  tag?: ReactNode
  /** Default follows `type`: success, warning, critical. */
  tagTone?: MetricTagTone
  /** Replaces the tag icon (angle-up, or a triangle for warning). */
  tagIcon?: ReactNode
  /** The 32px icon above the headline. */
  icon?: ReactNode
  /** Values of the trend line; leave out to hide it. */
  trend?: number[]
  /** The point of the trend that carries the marker. */
  highlightIndex?: number
  /** Names the trend for screen readers. */
  chartLabel?: string
  /** Shows the chevron button next to the headline. */
  onOpen?: () => void
  /** The name of that button. Default: "Open <title>". */
  openLabel?: string
  /** Footer text at the start, for example two short lines. */
  metadata?: ReactNode
  /** The footer button, for example "View report". */
  action?: { label: string; onClick: () => void }
}

const toneFor = {
  default: 'success',
  warning: 'warning',
  critical: 'critical',
} as const

/**
 * Figma's Metric Card: one key number with its status, its trend and a way
 * to open the report. Built from `Card`, `CardFooter` and `Button`.
 */
export function MetricCard({
  type = 'default',
  title,
  headingLevel = 3,
  value,
  subtitle,
  tag,
  tagTone,
  tagIcon,
  icon,
  trend,
  highlightIndex,
  chartLabel,
  onOpen,
  openLabel,
  metadata,
  action,
  className,
  ...props
}: MetricCardProps) {
  const Heading = `h${headingLevel}` as 'h3'
  const tone = tagTone ?? toneFor[type]
  const defaultIcon = (
    <Icon
      name={
        type === 'warning' ? 'symbols/exclamation-triangle' : 'arrows/angle-up'
      }
      size="small"
    />
  )
  const footer =
    metadata || action ? (
      <CardFooter
        metadata={metadata}
        actions={
          action && (
            <Button
              severity="tertiary"
              size="small"
              leftIcon={<Icon name="arrows/chevron-right" size="small" />}
              rightIcon={<Icon name="arrows/chevron-right" size="small" />}
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          )
        }
      />
    ) : undefined

  return (
    <Card
      {...props}
      footer={footer}
      className={['metric-card', `metric-card--${type}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      {tag && (
        <MetricTag tone={tone} icon={tagIcon ?? defaultIcon}>
          {tag}
        </MetricTag>
      )}
      {icon && <span className="metric-card__icon">{icon}</span>}
      <div className="metric-card__text">
        <div className="metric-card__headline">
          <Heading className="metric-card__title">{title}</Heading>
          {onOpen && (
            <Button
              iconOnly
              severity="tertiary"
              size="small"
              aria-label={openLabel ?? `Open ${title}`}
              icon={<Icon name="arrows/chevron-right" size="small" />}
              onClick={onOpen}
            />
          )}
        </div>
        {value && <p className="metric-card__value">{value}</p>}
        {subtitle && <p className="metric-card__subtitle">{subtitle}</p>}
      </div>
      {trend && trend.length > 1 && (
        <Sparkline
          values={trend}
          tone={toneFor[type]}
          highlightIndex={highlightIndex}
          label={chartLabel}
        />
      )}
    </Card>
  )
}
