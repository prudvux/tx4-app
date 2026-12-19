import { type ComponentProps, type ReactNode, useId } from 'react'
import type { AccessibleName } from '@/components/InputText'
import './Checkbox.css'

export type CheckboxProps = Omit<
  ComponentProps<'input'>,
  'type' | 'size' | 'children' | 'aria-label' | 'aria-labelledby'
> &
  AccessibleName & {
    size?: 'regular' | 'large'
    /** Second line under the label. Needs a `label`. */
    subtext?: ReactNode
    /** "Some but not all": draws a dash. */
    indeterminate?: boolean
  }

export function Checkbox({
  label,
  subtext,
  size = 'regular',
  indeterminate = false,
  className,
  ref,
  ...props
}: CheckboxProps) {
  const id = useId()
  const labelId = `${id}-label`
  const subtextId = `${id}-subtext`
  const hasSubtext = Boolean(label && subtext)
  const classes = ['checkbox', `checkbox--${size}`, className]
    .filter(Boolean)
    .join(' ')

  // `indeterminate` has no attribute, and a click clears it, so set it each render.
  const setInput = (node: HTMLInputElement | null) => {
    if (node) node.indeterminate = indeterminate
    if (typeof ref === 'function') return ref(node)
    if (ref) ref.current = node
  }

  return (
    <label className={classes}>
      <span className="checkbox__control">
        <input
          // The subtext describes the box; it is not part of its name.
          aria-labelledby={
            hasSubtext && !props['aria-label'] ? labelId : undefined
          }
          {...props}
          aria-describedby={
            [props['aria-describedby'], hasSubtext && subtextId]
              .filter(Boolean)
              .join(' ') || undefined
          }
          ref={setInput}
          type="checkbox"
        />
        <span className="checkbox__box" aria-hidden="true">
          <svg className="checkbox__icon" viewBox="0 0 16 16">
            <path className="checkbox__check" d="M13 4.5 6.125 11.5 3 8.318" />
            <path className="checkbox__dash" d="M4 8h8" />
          </svg>
        </span>
      </span>
      {label && (
        <span className="checkbox__text">
          <span id={labelId} className="checkbox__label">
            {label}
          </span>
          {hasSubtext && (
            <span id={subtextId} className="checkbox__subtext">
              {subtext}
            </span>
          )}
        </span>
      )}
    </label>
  )
}
