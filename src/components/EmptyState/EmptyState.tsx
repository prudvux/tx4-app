import type { ComponentProps, ReactNode } from 'react'
import './EmptyState.css'
import { EmptyStateArt } from './EmptyStateArt'

export type EmptyStateType = 'loading' | 'zero' | 'empty' | 'error'
export type EmptyStateSize = 'full' | 'card'

/** The wording drawn in Figma for each type; callers can replace either line. */
const defaults: Record<EmptyStateType, { title: string; description: string }> =
  {
    loading: {
      title: 'Loading...',
      description: 'We are fetching the data for you.',
    },
    zero: {
      title: 'No data has been created yet',
      description: 'Get started by creating your first data.',
    },
    empty: {
      title: 'No Results found',
      description:
        'There are no records matching your current filters. Altering your search criteria and try again.',
    },
    error: {
      title: 'Something went wrong',
      description:
        'We could not load the data at the moment. Kindly try again in some time or contact our support.',
    },
  }

export type EmptyStateProps = Omit<ComponentProps<'section'>, 'title'> & {
  /** Why there is nothing to show. */
  type?: EmptyStateType
  /** `full` fills a page body; `card` sits inside a card or a narrow column. */
  size?: EmptyStateSize
  title?: ReactNode
  description?: ReactNode
  /**
   * The picture above the text. Left out, it shows the Figma illustration for
   * the type; pass your own node to replace it, or `null` for none.
   */
  illustration?: ReactNode
  /** What the user can do next, usually one `Button`. */
  action?: ReactNode
  /** Level of the title, so it fits the page's heading order. */
  headingLevel?: 2 | 3 | 4
}

export function EmptyState({
  type = 'empty',
  size = 'full',
  title = defaults[type].title,
  description = defaults[type].description,
  illustration = <EmptyStateArt type={type} />,
  action,
  headingLevel = 2,
  className,
  ...props
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const
  const classes = [
    'empty-state',
    `empty-state--${type}`,
    `empty-state--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  // Loading is announced politely and marked busy; an error interrupts.
  const live =
    type === 'loading'
      ? ({ role: 'status', 'aria-busy': true } as const)
      : type === 'error'
        ? ({ role: 'alert' } as const)
        : {}

  return (
    <section {...live} {...props} className={classes}>
      <div className="empty-state__content">
        {illustration != null && illustration !== false && (
          <div className="empty-state__illustration">{illustration}</div>
        )}
        <div className="empty-state__text">
          <Heading className="empty-state__title">{title}</Heading>
          <p className="empty-state__description">{description}</p>
        </div>
        {action && <div className="empty-state__action">{action}</div>}
      </div>
    </section>
  )
}
