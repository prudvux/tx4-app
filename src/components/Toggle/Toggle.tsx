import type { ComponentProps } from 'react'
import type { AccessibleName } from '@/components/InputText'
import './Toggle.css'

export type ToggleProps = Omit<
  ComponentProps<'input'>,
  'type' | 'role' | 'size' | 'children' | 'aria-label' | 'aria-labelledby'
> &
  AccessibleName

/** An on/off switch for a setting that applies at once. */
export function Toggle({ label, className, ...props }: ToggleProps) {
  return (
    <label className={['toggle', className].filter(Boolean).join(' ')}>
      <span className="toggle__switch">
        <input {...props} type="checkbox" role="switch" />
        <span className="toggle__track" aria-hidden="true" />
      </span>
      {label && <span className="toggle__label">{label}</span>}
    </label>
  )
}
