import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import './DetailDrawer.css'

type Layout =
  | { variant?: 'inline'; size?: 'small' | 'medium' }
  | { variant: 'overlay'; size?: 'small' | 'medium' | 'large' }

export type DetailDrawerProps = Omit<ComponentProps<'div'>, 'title'> &
  Layout & {
    open: boolean
    /** Close or Escape was asked. The drawer closes when `open` turns false. */
    onClose: () => void
    title: string
    description?: ReactNode
    headingLevel?: 2 | 3 | 4
    /** Shows Back. Give it only after navigating inside the drawer. */
    onBack?: () => void
    backLabel?: string
    closeLabel?: string
    /** Identifies the view shown; focus moves to the title when it changes. */
    viewKey?: string
    /** Footer text at the start. */
    metadata?: ReactNode
    /** Footer buttons at the end, secondary before primary. */
    actions?: ReactNode
  }

const focusable =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'

/**
 * Figma's Detail Drawer: a side panel with a fixed header and footer around a
 * scrolling body. `inline` sits beside the page; `overlay` is modal.
 */
export function DetailDrawer({
  open,
  onClose,
  variant = 'inline',
  size = 'small',
  title,
  description,
  headingLevel = 2,
  onBack,
  backLabel = 'Back',
  closeLabel = 'Close',
  viewKey = title,
  metadata,
  actions,
  children,
  className,
  onKeyDown,
  ref,
  ...props
}: DetailDrawerProps) {
  const panel = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const titleId = useId()
  const descriptionId = useId()
  const Heading = `h${headingLevel}` as 'h2'
  const overlay = variant === 'overlay'

  useImperativeHandle(ref, () => panel.current!)

  // Remember what opened the drawer and hand focus back to it.
  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const element = panel.current
    return () => {
      const active = document.activeElement
      // Leave focus alone if the person has already moved on.
      const ours = active === document.body || element?.contains(active)
      if (ours && opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    // The drawer is where the person is looking; do not scroll the page.
    if (open) heading.current?.focus({ preventScroll: true })
  }, [open, viewKey])

  if (!open) return null

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    if (event.key === 'Escape') {
      // An open list or picker inside closes first.
      const target = event.target as HTMLElement
      if (target.closest('[aria-expanded="true"]')) return
      event.preventDefault()
      onClose()
    } else if (event.key === 'Tab' && overlay) {
      const items = [...panel.current!.querySelectorAll<HTMLElement>(focusable)]
      const first = items[0]
      const last = items.at(-1)
      const at = document.activeElement
      if (event.shiftKey && (at === first || at === heading.current)) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && at === last) {
        event.preventDefault()
        first?.focus()
      }
    }
  }

  const drawer = (
    <div
      role={overlay ? 'dialog' : 'complementary'}
      aria-modal={overlay || undefined}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      {...props}
      ref={panel}
      onKeyDown={handleKeyDown}
      className={[
        'detail-drawer',
        `detail-drawer--${variant}`,
        `detail-drawer--${size}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="detail-drawer__header">
        {onBack && (
          <Button
            iconOnly
            severity="tertiary"
            size="large"
            className="detail-drawer__control"
            aria-label={backLabel}
            icon={<Icon name="arrows/angle-left" size="large" />}
            onClick={onBack}
          />
        )}
        <div className="detail-drawer__heading">
          <Heading
            ref={heading}
            id={titleId}
            className="detail-drawer__title"
            tabIndex={-1}
          >
            {title}
          </Heading>
          {description && (
            <p id={descriptionId} className="detail-drawer__description">
              {description}
            </p>
          )}
        </div>
        <Button
          iconOnly
          severity="tertiary"
          size="large"
          className="detail-drawer__control"
          aria-label={closeLabel}
          icon={<Icon name="general/cancel" size="large" />}
          onClick={onClose}
        />
      </div>

      <div className="detail-drawer__body">{children}</div>

      {(metadata || actions) && (
        <div className="detail-drawer__footer">
          <div className="detail-drawer__metadata">{metadata}</div>
          {actions && <div className="detail-drawer__actions">{actions}</div>}
        </div>
      )}
    </div>
  )

  if (!overlay) return drawer

  return createPortal(
    <div className="detail-drawer__layer">
      {/* Pressing the scrim must not take focus out of the dialog. */}
      <div
        className="detail-drawer__scrim"
        aria-hidden="true"
        onMouseDown={(event) => event.preventDefault()}
      />
      {drawer}
    </div>,
    document.body,
  )
}
