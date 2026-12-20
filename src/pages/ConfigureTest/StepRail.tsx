import { useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { Tooltip } from '@/components/Tooltip'
import type { TestStep } from './parameters'

export type StepRailProps = {
  steps: TestStep[]
  current: number
  /** Steps with a problem to solve. */
  invalid: number[]
  onSelect: (index: number) => void
}

/** Jumps to any step; opens to show the steps' names. */
export function StepRail({ steps, current, invalid, onSelect }: StepRailProps) {
  const [expanded, setExpanded] = useState(false)
  return (
    <nav
      className={`step-rail${expanded ? ' step-rail--expanded' : ''}`}
      aria-label="Configuration steps"
    >
      <div className="step-rail__header">
        {expanded && <p className="step-rail__title">Test Phases</p>}
        <Button
          className="step-rail__toggle"
          severity="tertiary"
          size="medium"
          iconOnly
          aria-label={expanded ? 'Hide step names' : 'Show step names'}
          aria-expanded={expanded}
          icon={
            <Icon
              name={expanded ? 'arrows/chevron-left' : 'arrows/chevron-right'}
            />
          }
          onClick={() => setExpanded(!expanded)}
        />
      </div>
      <ol className="step-rail__list">
        {steps.map((step, index) => {
          const problem = invalid.includes(index)
          const label = step.railLabel ?? step.title
          const button = (
            <button
              type="button"
              className="step-rail__step"
              aria-current={index === current ? 'step' : undefined}
              aria-label={problem ? `${label}: needs attention` : label}
              onClick={() => onSelect(index)}
            >
              {problem && (
                <Icon
                  name="symbols/exclamation-circle"
                  size="small"
                  className="step-rail__problem"
                />
              )}
              <img src={step.icon} alt="" />
              {expanded && <span>{label.replace('-', '\u2011')}</span>}
            </button>
          )
          return (
            <li key={step.id}>
              {expanded ? button : <Tooltip text={label}>{button}</Tooltip>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
