import { useEffect, useState, type ComponentProps } from 'react'
import { clamp, formatCount, toneFor, type CountTone } from './countValue'
import './Count.css'

export type CountProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** 0 to 100. Rounded and clamped. */
  value?: number
  /** Text colour. Without it, light for 0 to 25 and 91 to 100, dark between. */
  tone?: CountTone
  /** Counts up to `value` one step at a time. */
  animate?: boolean
  /** Time per step while counting, in milliseconds. The design uses 75. */
  stepMs?: number
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function Count({
  value = 0,
  tone,
  animate = false,
  stepMs = 75,
  className,
  'aria-label': ariaLabel = 'Progress',
  ...rest
}: CountProps) {
  const target = clamp(value)
  const instant = !animate || prefersReducedMotion()
  const [step, setStep] = useState(0)
  // A lower value is shown at once, and counting restarts from it.
  if (step > target) setStep(target)
  const shown = instant ? target : Math.min(step, target)

  useEffect(() => {
    if (instant || shown >= target) return
    const timer = setTimeout(() => setStep(shown + 1), stepMs)
    return () => clearTimeout(timer)
  }, [instant, shown, target, stepMs])

  const text = formatCount(shown)
  return (
    <div
      {...rest}
      role="meter"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={target}
      aria-valuetext={`${target}%`}
      className={['count', `count--${tone ?? toneFor(shown)}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="count__value" aria-hidden="true">
        {text}
      </span>
    </div>
  )
}
