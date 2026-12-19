import type { ComponentProps } from 'react'
import type { AccessibleName } from '@/components/InputText'
import './RadioButton.css'

export type RadioButtonProps = Omit<
  ComponentProps<'input'>,
  'type' | 'size' | 'children' | 'aria-label' | 'aria-labelledby'
> &
  AccessibleName & {
    size?: 'small' | 'medium' | 'large'
  }

/** One choice of several. Radios with the same `name` form a group. */
export function RadioButton({
  label,
  size = 'medium',
  className,
  ...props
}: RadioButtonProps) {
  const classes = ['radio-button', `radio-button--${size}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <label className={classes}>
      <span className="radio-button__control">
        <input {...props} type="radio" />
        {/* One vector drawing keeps the circles round and concentric. */}
        <svg className="radio-button__graphic" aria-hidden="true">
          <circle className="radio-button__circle" cx="50%" cy="50%" />
          <circle className="radio-button__dot" cx="50%" cy="50%" />
          <circle className="radio-button__ring" cx="50%" cy="50%" />
        </svg>
      </span>
      {label && <span className="radio-button__label">{label}</span>}
    </label>
  )
}
