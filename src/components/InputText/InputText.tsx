import type { ComponentProps } from 'react'
import { Field, type AccessibleName, type FieldProps } from './Field'

export type InputTextBaseProps = Omit<
  ComponentProps<'input'>,
  'size' | 'children' | 'aria-label' | 'aria-labelledby'
> &
  FieldProps & { size?: 'normal' | 'large' }

export type InputTextProps = InputTextBaseProps & AccessibleName

export function InputText({
  label,
  size = 'normal',
  corner,
  suffix,
  leftIcon,
  rightIcon,
  helperText,
  error,
  success,
  className,
  id,
  required,
  disabled,
  type = 'text',
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...inputProps
}: InputTextProps) {
  return (
    <Field
      kind={size}
      {...{ label, corner, suffix, leftIcon, rightIcon, helperText }}
      {...{ error, success, id, required, disabled, describedBy, className }}
    >
      {(control) => (
        <input
          {...inputProps}
          {...control}
          aria-invalid={control['aria-invalid'] ?? ariaInvalid}
          type={type}
          required={required}
          disabled={disabled}
        />
      )}
    </Field>
  )
}
