import { useId, type ComponentProps, type ReactNode } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import './FilterPanel.css'

export type FilterPanelProps = Omit<ComponentProps<'section'>, 'title'> & {
  title?: ReactNode
  /** Line under the title. */
  description?: ReactNode
  /** Shows the back arrow when given. */
  onBack?: () => void
  /** Shows the close button when given. */
  onClose?: () => void
  /** Clear all: the filter fields are the caller's to reset. */
  onClear?: () => void
  onApply?: () => void
  clearLabel?: string
  applyLabel?: string
  clearDisabled?: boolean
  applyDisabled?: boolean
  /** Optional extra action at the start of the footer, such as "Save filter". */
  extraAction?: { label: string; onClick: () => void }
  backLabel?: string
  closeLabel?: string
  /** The filter fields. Any form components can be placed here. */
  children?: ReactNode
}

/**
 * Figma's Advanced filter panel: a drawer with a header, a scrolling body
 * for the filter fields and a footer with the actions.
 */
export function FilterPanel({
  title = 'Filter panel',
  description,
  onBack,
  onClose,
  onClear,
  onApply,
  clearLabel = 'Clear all',
  applyLabel = 'Apply',
  clearDisabled,
  applyDisabled,
  extraAction,
  backLabel = 'Back',
  closeLabel = 'Close',
  children,
  className,
  ...props
}: FilterPanelProps) {
  const titleId = useId()
  return (
    <section
      aria-labelledby={titleId}
      {...props}
      className={['filter-panel', className].filter(Boolean).join(' ')}
    >
      <header className="filter-panel__header">
        <div className="filter-panel__heading">
          {onBack && (
            <button
              type="button"
              className="filter-panel__icon-button"
              aria-label={backLabel}
              onClick={onBack}
            >
              <Icon name="arrows/angle-left" size="large" />
            </button>
          )}
          <div className="filter-panel__titles">
            <h2 className="filter-panel__title" id={titleId}>
              {title}
            </h2>
            {description && (
              <p className="filter-panel__description">{description}</p>
            )}
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            className="filter-panel__icon-button"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <Icon name="math/times" size="large" />
          </button>
        )}
      </header>
      <div className="filter-panel__body">{children}</div>
      <footer className="filter-panel__footer">
        {extraAction && (
          <Button
            severity="tertiary"
            size="medium"
            className="filter-panel__action"
            onClick={extraAction.onClick}
          >
            {extraAction.label}
          </Button>
        )}
        <div className="filter-panel__main-actions">
          <Button
            severity="secondary"
            size="medium"
            className="filter-panel__action"
            disabled={clearDisabled}
            onClick={onClear}
          >
            {clearLabel}
          </Button>
          <Button
            severity="primary"
            size="medium"
            className="filter-panel__action"
            disabled={applyDisabled}
            onClick={onApply}
          >
            {applyLabel}
          </Button>
        </div>
      </footer>
    </section>
  )
}
