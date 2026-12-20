import type { ReactNode } from 'react'
import { InputText } from '@/components/InputText'
import { MultiSelect } from '@/components/MultiSelect'
import { Select } from '@/components/Select'
import { UnitInput } from '@/components/UnitInput'
import type { Parameter } from './parameters'
import { convert, type Values } from './values'

export type ParameterFieldProps = {
  parameter: Parameter
  values: Values
  onChange: (values: Values) => void
  error?: string
  /** Explains the field or its error, under the control. */
  note?: ReactNode
  onFocus?: () => void
}

const toOptions = (values: string[]) =>
  values.map((value) => ({ value, label: value }))

/** One parameter: its name and the control for its value. */
export function ParameterField({
  parameter,
  values,
  onChange,
  error,
  note,
  onFocus,
}: ParameterFieldProps) {
  const { id, label } = parameter
  const text = values.text[id] ?? ''
  const setText = (next: string) =>
    onChange({ ...values, text: { ...values.text, [id]: next } })

  return (
    <div className="configure-field" data-parameter={id} onFocus={onFocus}>
      <span className="configure-field__label" aria-hidden="true">
        {label}
      </span>
      <div className="configure-field__control">
        {parameter.kind === 'select' && (
          <Select
            aria-label={label}
            options={toOptions(parameter.options)}
            value={text}
            onValueChange={setText}
          />
        )}
        {parameter.kind === 'text' && (
          <InputText
            aria-label={label}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
        )}
        {/* One unit leaves nothing to pick: it is only shown. */}
        {parameter.kind === 'quantity' && parameter.units.length === 1 && (
          <InputText
            aria-label={label}
            inputMode="decimal"
            suffix={parameter.units[0]}
            value={text}
            error={error}
            onChange={(event) => setText(event.target.value)}
          />
        )}
        {parameter.kind === 'quantity' && parameter.units.length > 1 && (
          <UnitInput
            aria-label={label}
            units={parameter.units}
            unit={values.unit[id]}
            value={text}
            error={error}
            onChange={(event) => setText(event.target.value)}
            onUnitChange={(unit) =>
              onChange({
                ...values,
                unit: { ...values.unit, [id]: unit },
                text: {
                  ...values.text,
                  [id]: convert(text, values.unit[id], unit),
                },
              })
            }
          />
        )}
        {parameter.kind === 'tags' && (
          <MultiSelect
            aria-label={label}
            filterable={false}
            leftIcon={null}
            options={toOptions(parameter.options)}
            value={values.tags[id]}
            onValueChange={(next) =>
              onChange({ ...values, tags: { ...values.tags, [id]: next } })
            }
          />
        )}
        {note}
      </div>
    </div>
  )
}
