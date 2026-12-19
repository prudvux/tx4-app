import type { ReactNode } from 'react'
import { Card, CardHeader, type CardProps } from '@/components/Card'
import './RotatorCard.css'

export type RotatorCardProps = Pick<
  CardProps,
  'id' | 'className' | 'style' | 'ref'
> & {
  /** `smaller` is the faded, reduced card waiting its turn in a rotator. */
  variant?: 'default' | 'smaller'
  /** The name of the item. */
  title: string
  /** Line under the title, such as a short name and serial number. */
  subtitle?: ReactNode
  /** Picture of the item. */
  image: string
  /** Leave empty when the title already says what the picture shows. */
  imageAlt?: string
  /** A `Tag` with the item's state. */
  tag?: ReactNode
  headingLevel?: 2 | 3 | 4
  /** Makes the whole card a button. */
  onSelect?: () => void
}

/** Figma's Rotator Card V2: a picture beside a name, details and state. */
export function RotatorCard({
  variant = 'default',
  title,
  subtitle,
  image,
  imageAlt = '',
  tag,
  headingLevel = 3,
  onSelect,
  className,
  ...props
}: RotatorCardProps) {
  return (
    <Card
      {...props}
      className={['rotator-card', `rotator-card--${variant}`, className]
        .filter(Boolean)
        .join(' ')}
      direction="left-horizontal"
      colorStrip={false}
      dimmed={variant === 'smaller'}
      select={onSelect && { label: title, onSelect }}
      media={
        <div className="rotator-card__figure">
          <img className="rotator-card__image" src={image} alt={imageAlt} />
        </div>
      }
      header={
        <CardHeader
          title={title}
          subtitle={subtitle}
          headingLevel={headingLevel}
        />
      }
    >
      {tag}
    </Card>
  )
}
