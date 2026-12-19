import './LiveValue.css'
import type { ComponentProps } from 'react'

export type LiveValueRowProps = ComponentProps<'div'> & {
  /** Names the group for assistive technology. */
  label?: string
}

/** A row of `LiveValue` cards sharing the width equally. */
export function LiveValueRow({
  label = 'Live measurements',
  className,
  children,
  ...props
}: LiveValueRowProps) {
  return (
    <div
      {...props}
      role="group"
      aria-label={label}
      className={['live-value-row', className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  )
}
