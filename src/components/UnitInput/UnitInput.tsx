import { useId, useState } from 'react'
import {
  InputText,
  type AccessibleName,
  type InputTextBaseProps,
} from '@/components/InputText'
import { UnitSelect } from './UnitSelect'
import './UnitInput.css'

export type UnitInputProps = Omit<
  InputTextBaseProps,
  'type' | 'suffix' | 'rightIcon'
> &
  AccessibleName & {
    units: readonly string[]
    unit?: string
    defaultUnit?: string
    onUnitChange?: (unit: string) => void
    unitLabel?: string
  }

export function UnitInput({
  units,
  unit,
  defaultUnit,
  onUnitChange,
  unitLabel = 'Unit',
  className,
  disabled,
  readOnly,
  inputMode = 'decimal',
  'aria-describedby': describedBy,
  ...inputProps
}: UnitInputProps) {
  const unitId = useId()
  const [picked, setPicked] = useState(defaultUnit ?? units[0] ?? '')
  const selected = unit ?? picked

  return (
    <InputText
      {...inputProps}
      className={['unit-input', className].filter(Boolean).join(' ')}
      disabled={disabled}
      readOnly={readOnly}
      inputMode={inputMode}
      aria-describedby={[describedBy, unitId].filter(Boolean).join(' ')}
      rightIcon={
        <UnitSelect
          units={units}
          unit={selected}
          label={unitLabel}
          valueId={unitId}
          disabled={Boolean(disabled || readOnly)}
          onSelect={(next) => {
            setPicked(next)
            onUnitChange?.(next)
          }}
        />
      }
    />
  )
}
