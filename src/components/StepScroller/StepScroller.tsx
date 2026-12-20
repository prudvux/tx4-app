import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { StepCard } from '@/components/StepCard'
import './StepScroller.css'

export type ScrollerStep = {
  id: string
  title: string
  content: ReactNode
  /** Trailing actions in the card's header. */
  actions?: ReactNode
  /** Holds the person on this step until it is complete. */
  nextDisabled?: boolean
}

export type StepScrollerProps = Omit<ComponentProps<'div'>, 'aria-label'> & {
  steps: ScrollerStep[]
  /** The current step from 0. Leave it out to let the component keep track. */
  activeStep?: number
  defaultStep?: number
  onStepChange?: (index: number) => void
  /** The last step's button was pressed. */
  onFinish?: () => void
  finishLabel?: string
  nextLabel?: string
  previousLabel?: string
  headingLevel?: 2 | 3 | 4
  'aria-label': string
}

/** A vertical swipe this long, in px, moves one step. */
const swipe = 50

/**
 * Figma's Scroll Frame: a short task one step at a time, with the previous and
 * next steps faded above and below.
 */
export function StepScroller({
  steps,
  activeStep,
  defaultStep = 0,
  onStepChange,
  onFinish,
  finishLabel = 'Save',
  nextLabel = 'Next',
  previousLabel = 'Previous',
  headingLevel = 3,
  className,
  onPointerDown,
  onPointerUp,
  ...props
}: StepScrollerProps) {
  const [ownStep, setOwnStep] = useState(defaultStep)
  const last = steps.length - 1
  const active = Math.max(0, Math.min(activeStep ?? ownStep, last))
  const root = useRef<HTMLDivElement | null>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const shown = useRef(active)
  const press = useRef<number | null>(null)

  function go(index: number) {
    const next = Math.max(0, Math.min(index, last))
    if (next === active) return
    if (next > active && steps[active].nextDisabled) return
    setOwnStep(next)
    onStepChange?.(next)
  }

  // The button just pressed leaves with its card: take focus to the new one.
  useEffect(() => {
    if (shown.current === active) return
    shown.current = active
    const focused = document.activeElement
    if (focused === document.body || root.current?.contains(focused)) {
      cards.current[active]?.focus({ preventScroll: true })
    }
  }, [active])

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    onPointerDown?.(event)
    // Dragging inside the current card selects text or scrolls; leave it be.
    const inCard = cards.current[active]?.contains(event.target as Node)
    press.current = inCard ? null : event.clientY
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    onPointerUp?.(event)
    if (press.current === null) return
    const moved = event.clientY - press.current
    press.current = null
    if (Math.abs(moved) >= swipe) go(moved < 0 ? active + 1 : active - 1)
  }

  return (
    <div
      role="group"
      aria-roledescription="step by step"
      {...props}
      ref={(node) => {
        root.current = node
      }}
      className={['step-scroller', className].filter(Boolean).join(' ')}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div className="step-scroller__dots" aria-hidden="true">
        {steps.map((step, index) => (
          <span
            key={step.id}
            className={
              index === active
                ? 'step-scroller__dot step-scroller__dot--active'
                : 'step-scroller__dot'
            }
          />
        ))}
      </div>

      <div className="step-scroller__stage">
        {steps.map((step, index) => {
          const offset = index - active
          const current = offset === 0
          const position = current
            ? 'current'
            : offset === -1
              ? 'previous'
              : offset === 1
                ? 'next'
                : offset < 0
                  ? 'before'
                  : 'after'
          return (
            <div
              key={step.id}
              className={`step-scroller__slide step-scroller__slide--${position}`}
            >
              <div
                ref={(node) => {
                  cards.current[index] = node
                }}
                role="group"
                aria-label={`Step ${index + 1} of ${steps.length}: ${step.title}`}
                className="step-scroller__step"
                tabIndex={-1}
                inert={!current}
                aria-hidden={!current || undefined}
              >
                <StepCard
                  title={step.title}
                  headingLevel={headingLevel}
                  actions={step.actions}
                  onPrevious={index > 0 ? () => go(index - 1) : undefined}
                  onNext={() => (index === last ? onFinish?.() : go(index + 1))}
                  previousLabel={previousLabel}
                  nextLabel={index === last ? finishLabel : nextLabel}
                  nextDisabled={step.nextDisabled}
                >
                  {step.content}
                </StepCard>
              </div>
              {(position === 'previous' || position === 'next') && (
                // A pointer shortcut; the buttons do the same from the keyboard.
                <div
                  className="step-scroller__peek"
                  aria-hidden="true"
                  onClick={() => go(index)}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
