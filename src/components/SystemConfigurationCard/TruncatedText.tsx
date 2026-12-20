import { useRef, useState } from 'react'
import { Tooltip } from '@/components/Tooltip'

export type TruncatedTextProps = {
  text: string
  className: string
  /** Shows the full text too, as while the card has the keyboard focus. */
  focused?: boolean
  onClick?: () => void
  /** `down` sits above the text, `up` below it. */
  direction?: 'up' | 'down'
}

/** One line of text, with the whole of it in a tooltip when it is cut off. */
export function TruncatedText({
  text,
  className,
  focused = false,
  onClick,
  direction = 'down',
}: TruncatedTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [cut, setCut] = useState(false)
  // Measured when asked for: the width follows the card's.
  const measure = () => {
    const element = ref.current
    setCut(Boolean(element && element.scrollWidth > element.clientWidth))
  }

  return (
    <Tooltip
      className="system-card__truncated"
      direction={direction}
      // Empty until needed, so the text is not in the page twice.
      text={cut ? text : null}
      open={cut ? focused || undefined : false}
      onPointerEnter={measure}
    >
      <span
        ref={(node) => {
          ref.current = node
          if (node && focused && !cut) measure()
        }}
        className={className}
        onClick={onClick}
      >
        {text}
      </span>
    </Tooltip>
  )
}
