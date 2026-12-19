import {
  cloneElement,
  useEffect,
  useId,
  useState,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from 'react'
import './Tooltip.css'

export type TooltipProps = Omit<ComponentProps<'span'>, 'children'> & {
  /** Short, non-interactive help. */
  text: ReactNode
  /**
   * Figma's Direction. `right` and `left` put the tooltip on that side of the
   * trigger. `down` and `up` say where the arrow points: `down` sits above the
   * trigger, `up` below it.
   */
  direction?: 'right' | 'left' | 'down' | 'up'
  /** Forces the tooltip shown or hidden. Leave it out for hover and focus. */
  open?: boolean
  /** The one focusable element the tooltip describes. */
  children: ReactElement<{ 'aria-describedby'?: string }>
}

export function Tooltip({
  text,
  direction = 'right',
  open,
  children,
  className,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: TooltipProps) {
  const id = useId()
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const isOpen = open ?? ((hovered || focused) && !dismissed)

  // On the document, so that a tooltip opened by hover alone can be closed too.
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDismissed(true)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const describedBy = [children.props['aria-describedby'], id]
    .filter(Boolean)
    .join(' ')

  return (
    <span
      {...props}
      className={['tooltip', className].filter(Boolean).join(' ')}
      onPointerEnter={(event) => {
        setHovered(true)
        setDismissed(false)
        onPointerEnter?.(event)
      }}
      onPointerLeave={(event) => {
        setHovered(false)
        onPointerLeave?.(event)
      }}
      onFocus={(event) => {
        setFocused(true)
        setDismissed(false)
        onFocus?.(event)
      }}
      onBlur={(event) => {
        setFocused(false)
        onBlur?.(event)
      }}
    >
      {cloneElement(children, { 'aria-describedby': describedBy })}
      <span
        className={`tooltip__popup tooltip__popup--${direction}`}
        id={id}
        role="tooltip"
        hidden={!isOpen}
      >
        <span className="tooltip__text">{text}</span>
      </span>
    </span>
  )
}
