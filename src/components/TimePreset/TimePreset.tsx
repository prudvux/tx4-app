import { useImperativeHandle, useRef, useState } from 'react'
import { Icon } from '@/components/Icon'
import { Select, type SelectProps } from '@/components/Select'
import './TimePreset.css'

// Keeps the choice between `label` and `aria-label` that a plain Omit loses.
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never

export type TimePresetProps = DistributiveOmit<
  SelectProps,
  | 'size'
  | 'filterable'
  | 'indicator'
  | 'leftIcon'
  | 'suffix'
  | 'corner'
  | 'success'
> & {
  /** Name of the button that empties the field. */
  clearLabel?: string
}

export function TimePreset({
  value,
  defaultValue = '',
  onValueChange,
  placeholder = 'Select time preset',
  clearLabel = 'Clear time preset',
  disabled,
  className,
  ref,
  ...props
}: TimePresetProps) {
  const [picked, setPicked] = useState(defaultValue)
  const current = value ?? picked

  const trigger = useRef<HTMLButtonElement>(null)
  useImperativeHandle(ref, () => trigger.current!, [])

  const change = (next: string) => {
    setPicked(next)
    onValueChange?.(next)
  }

  return (
    <Select
      {...props}
      ref={trigger}
      className={['time-preset', className].filter(Boolean).join(' ')}
      value={current}
      onValueChange={change}
      placeholder={placeholder}
      disabled={disabled}
      indicator={
        <>
          <Icon name="time/clock" />
          {current !== '' && !disabled && (
            <button
              type="button"
              className="time-preset__clear"
              aria-label={clearLabel}
              onClick={() => {
                change('')
                // This button is about to go.
                trigger.current?.focus()
              }}
            >
              <Icon name="math/times" />
            </button>
          )}
        </>
      }
    />
  )
}
