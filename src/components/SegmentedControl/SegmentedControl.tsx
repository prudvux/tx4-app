import type { ComponentProps, ReactNode } from 'react'
import './SegmentedControl.css'

export type Segment<Value extends string> = {
  value: Value
  label: string
  icon?: ReactNode
}

export type SegmentedControlProps<Value extends string> = Omit<
  ComponentProps<'div'>,
  'children' | 'onChange' | 'aria-label'
> & {
  'aria-label': string
  segments: readonly Segment<Value>[]
  value: Value
  onValueChange: (value: Value) => void
}

/** A choice between a few views, shown as joined buttons. */
export function SegmentedControl<Value extends string>({
  segments,
  value,
  onValueChange,
  className,
  ...props
}: SegmentedControlProps<Value>) {
  return (
    <div
      role="group"
      {...props}
      className={['segmented', className].filter(Boolean).join(' ')}
    >
      {segments.map((segment) => (
        <button
          key={segment.value}
          type="button"
          className="segmented__item"
          aria-pressed={segment.value === value}
          onClick={() => onValueChange(segment.value)}
        >
          {segment.icon && <span aria-hidden="true">{segment.icon}</span>}
          <span className="segmented__label">{segment.label}</span>
        </button>
      ))}
    </div>
  )
}
