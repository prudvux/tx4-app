import { Fragment, type ComponentProps, type ReactNode } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { Tag } from '@/components/Tag'
import {
  ProgramBadge,
  SeriesBadge,
  SpecimenDrawing,
  SpecimenInset,
  StressStrainGraph,
  type CurvePoint,
} from './illustrations'
import {
  testTypeLabels,
  type TestCardAppearance,
  type TestType,
} from './testTypes'
import './TestCard.css'

type BaseProps = Omit<
  ComponentProps<'article'>,
  'title' | 'children' | 'onClick'
> & {
  title: string
  /** Level of the heading element. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
}

export type AddTestCardProps = BaseProps & {
  variant: 'add'
  description: string
  onClick: () => void
}

type ContentProps = BaseProps & {
  /** Sets the drawing, the graph shape and the colour of the picture. */
  testType: TestType
  /** `tinted` is the design's variant 1, `tagged` its variant 2. */
  appearance?: TestCardAppearance
  /** Makes the whole card a button that opens it. */
  onOpen?: () => void
  /** Shows the "More" button. */
  onMore?: () => void
  /** Shows a lock beside the "More" button. */
  locked?: boolean
}

export type SeriesTestCardProps = ContentProps & {
  variant: 'series'
  date: string
  author: string
  specimenCount: number
  /** Measured stress–strain points; leave out for the typical shape. */
  curve?: readonly CurvePoint[]
}

export type ProgramTestCardProps = ContentProps & {
  variant: 'program'
  /** The standard the program follows, such as "ISO 527-2 (2019)". */
  standard: string
} & (
    | { source?: 'user'; date: string; author: string }
    | { source: 'zwickroell'; date?: never; author?: never }
  )

export type TestCardProps =
  AddTestCardProps | SeriesTestCardProps | ProgramTestCardProps

const join = (...names: (string | false | undefined)[]) =>
  names.filter(Boolean).join(' ')

/**
 * Figma's test cards: "Create New Test Series", a test series with its
 * stress–strain graph, and a test program with its specimen drawing.
 */
export function TestCard(props: TestCardProps) {
  if (props.variant === 'add') return <AddCard {...props} />
  if (props.variant === 'series') {
    const { date, author, specimenCount, curve, testType, variant, ...rest } =
      props
    return (
      <ContentCard
        {...rest}
        variant={variant}
        testType={testType}
        badge={<SeriesBadge />}
        meta={[date, author]}
        subtitle={`${specimenCount} Specimen`}
        media={
          <>
            <StressStrainGraph testType={testType} curve={curve} />
            <SpecimenInset testType={testType} />
          </>
        }
      />
    )
  }
  const {
    source = 'user',
    date,
    author,
    standard,
    testType,
    variant,
    ...rest
  } = props
  return (
    <ContentCard
      {...rest}
      variant={variant}
      testType={testType}
      badge={<ProgramBadge source={source} />}
      meta={source === 'zwickroell' ? ['ZwickRoell'] : [date!, author!]}
      subtitle={standard}
      media={
        <SpecimenDrawing
          testType={testType}
          appearance={rest.appearance ?? 'tinted'}
        />
      }
    />
  )
}

function AddCard({
  variant,
  title,
  description,
  onClick,
  headingLevel = 3,
  className,
  ...props
}: AddTestCardProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <article
      {...props}
      className={join('test-card', `test-card--${variant}`, className)}
    >
      <button
        type="button"
        className="test-card__open"
        aria-label={title}
        onClick={onClick}
      />
      <div className="test-card__plus" aria-hidden="true">
        {/* Figma's 31px plus. */}
        <svg viewBox="0 0 31 31" width="31" height="31">
          <path d="M17 14V1.5a1.5 1.5 0 0 0-3 0V14H1.5a1.5 1.5 0 0 0 0 3H14V29.5a1.5 1.5 0 0 0 3 0V17H29.5a1.5 1.5 0 0 0 0-3Z" />
        </svg>
      </div>
      <Heading className="test-card__title">{title}</Heading>
      <p className="test-card__description">{description}</p>
    </article>
  )
}

type ContentCardProps = ContentProps & {
  variant: 'series' | 'program'
  badge: ReactNode
  meta: string[]
  subtitle: string
  media: ReactNode
}

function ContentCard({
  variant,
  title,
  testType,
  badge,
  meta,
  subtitle,
  media,
  onOpen,
  onMore,
  locked = false,
  appearance = 'tinted',
  headingLevel = 3,
  className,
  ...props
}: ContentCardProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <article
      {...props}
      className={join(
        'test-card',
        `test-card--${variant}`,
        `test-card--${testType}`,
        `test-card--${appearance}`,
        className,
      )}
    >
      {onOpen && (
        <button
          type="button"
          className="test-card__open"
          aria-label={`Open ${title}`}
          onClick={onOpen}
        />
      )}
      <div className="test-card__header">
        {badge}
        <p className="test-card__meta">
          {meta.map((item, i) => (
            <Fragment key={i}>
              {i > 0 && <span aria-hidden="true">•</span>}
              <span>{item}</span>
            </Fragment>
          ))}
        </p>
        {locked && (
          <Icon className="test-card__lock" name="misc/lock" label="Locked" />
        )}
        {onMore && (
          <Button
            iconOnly
            severity="tertiary"
            className="test-card__more"
            aria-label={`More actions for ${title}`}
            icon={<Icon name="misc/ellipsis-vertical" />}
            onClick={onMore}
          />
        )}
      </div>
      <div className="test-card__media">
        {media}
        {appearance === 'tagged' && (
          <Tag
            className="test-card__type"
            icon={<span className="test-card__dot" />}
          >
            {testTypeLabels[testType]}
          </Tag>
        )}
      </div>
      <div className="test-card__text">
        <Heading className="test-card__title" title={title}>
          {title}
        </Heading>
        <p className="test-card__subtitle">{subtitle}</p>
      </div>
    </article>
  )
}
