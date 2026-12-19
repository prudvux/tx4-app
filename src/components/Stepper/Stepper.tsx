import type { ComponentProps, ReactNode } from 'react'
import './Stepper.css'

export type Step = {
  label: ReactNode
  description?: ReactNode
  /** Key, when steps can be added or reordered. */
  id?: string
}

export type StepperProps = Omit<ComponentProps<'ol'>, 'children' | 'type'> & {
  steps: Step[]
  /** Index of the step in progress; `steps.length` when all are done. */
  current: number
  orientation?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md'
  /** What unfinished steps show: their number, or a dot. */
  type?: 'number' | 'check'
  /** Read by screen readers after a finished step's label. */
  completedLabel?: string
}

// Figma draws the tick separately for each icon size.
const ticks = {
  sm: { viewBox: '0 0 12 12', path: 'M10 3 4.5 8.5 2 6' },
  md: { viewBox: '0 0 16 16', path: 'M13.333 4 6 11.333 2.667 8' },
}

export function Stepper({
  steps,
  current,
  orientation = 'horizontal',
  size = 'md',
  type = 'number',
  completedLabel = 'completed',
  className,
  ...props
}: StepperProps) {
  const classes = [
    'stepper',
    `stepper--${orientation}`,
    `stepper--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    // The role keeps list semantics in Safari, which drops them with the bullets.
    <ol aria-label="Progress" {...props} role="list" className={classes}>
      {steps.map((step, index) => {
        const status =
          index < current
            ? 'complete'
            : index === current
              ? 'current'
              : 'incomplete'

        return (
          <li
            key={step.id ?? index}
            className={`stepper__step stepper__step--${status}`}
            aria-current={status === 'current' ? 'step' : undefined}
          >
            <span
              className={`stepper__icon stepper__icon--${type}`}
              aria-hidden="true"
            >
              {status === 'complete' ? (
                <svg className="stepper__tick" viewBox={ticks[size].viewBox}>
                  <path d={ticks[size].path} />
                </svg>
              ) : type === 'number' ? (
                index + 1
              ) : (
                <svg className="stepper__dot" viewBox="0 0 10 10">
                  <circle cx="5" cy="5" r="5" />
                </svg>
              )}
            </span>
            <span className="stepper__content">
              <span className="stepper__label">
                {step.label}
                {status === 'complete' && (
                  <>
                    {' '}
                    <span className="stepper__hidden">{completedLabel}</span>
                  </>
                )}
              </span>
              {step.description && (
                <span className="stepper__description">{step.description}</span>
              )}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
