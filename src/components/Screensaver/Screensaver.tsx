import {
  useEffect,
  useRef,
  type ComponentProps,
  type KeyboardEvent,
} from 'react'
import { Count } from '@/components/Count'
import { phaseFor, type ScreensaverPhase } from './phase'
import './Screensaver.css'

export type ScreensaverProps = Omit<
  ComponentProps<'div'>,
  'children' | 'role'
> & {
  /** Material name, shown on the top line. */
  material: string
  /** Progress, 0 to 100. */
  value?: number
  /** Colour and label. Without it: elastic to 25, yielding to 60, breaking to 90, then fractured. */
  phase?: ScreensaverPhase
  /** Replaces the label text, for another language. */
  phaseLabel?: string
  /** Counts up to `value` one step at a time. */
  animate?: boolean
  /** Called on click, Enter, Space or Escape. */
  onDismiss?: () => void
}

const names: Record<ScreensaverPhase, string> = {
  elastic: 'Elastic',
  yielding: 'Yielding',
  breaking: 'Breaking',
  fractured: 'Fractured',
}

export function Screensaver({
  material,
  value = 0,
  phase,
  phaseLabel,
  animate = true,
  onDismiss,
  className,
  onClick,
  onKeyDown,
  ref,
  ...rest
}: ScreensaverProps) {
  const card = useRef<HTMLDivElement>(null)
  const current = phase ?? phaseFor(value)
  const light = current === 'elastic' || current === 'fractured'

  // Takes focus so that Enter, Space and Escape reach it.
  useEffect(() => {
    card.current?.focus({ preventScroll: true })
  }, [])

  function keys(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    if (['Escape', 'Enter', ' '].includes(event.key)) {
      event.preventDefault()
      onDismiss?.()
    }
  }

  return (
    <div
      {...rest}
      ref={ref}
      className={['screensaver', className].filter(Boolean).join(' ')}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) onDismiss?.()
      }}
    >
      <div
        ref={card}
        role="dialog"
        aria-modal="true"
        aria-label={material}
        tabIndex={-1}
        className={`screensaver__card screensaver__card--${current}`}
        onKeyDown={keys}
      >
        <div className="screensaver__text">
          <p className="screensaver__material">{material}</p>
          <p className="screensaver__phase" aria-live="polite">
            {phaseLabel ?? names[current].toUpperCase()}
          </p>
        </div>
        <Count
          className="screensaver__count"
          value={value}
          tone={light ? 'light' : 'dark'}
          animate={animate}
        />
      </div>
    </div>
  )
}
