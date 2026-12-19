import { useImperativeHandle, useRef, type ComponentProps } from 'react'
import { Field, type AccessibleName, type FieldProps } from './Field'
import { useCurrentValue } from './useCurrentValue'

export type TextareaProps = Omit<
  ComponentProps<'textarea'>,
  'children' | 'aria-label' | 'aria-labelledby'
> &
  FieldProps &
  AccessibleName & {
    /** Shows the characters remaining. Needs `maxLength`. */
    showCount?: boolean
  }

export function Textarea({
  label,
  corner,
  suffix,
  leftIcon,
  rightIcon,
  helperText,
  error,
  success,
  showCount = false,
  className,
  ref,
  id,
  required,
  disabled,
  value,
  defaultValue,
  maxLength,
  onChange,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...textareaProps
}: TextareaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  useImperativeHandle(ref, () => textareaRef.current!, [])
  const [current, setTyped] = useCurrentValue(textareaRef, value, defaultValue)

  const count =
    showCount && maxLength !== undefined
      ? `${Math.max(maxLength - current.length, 0)} characters remaining`
      : undefined

  return (
    <Field
      kind="textarea"
      {...{ label, corner, suffix, leftIcon, rightIcon }}
      {...{ error, success, id, required, disabled, describedBy, className }}
      helperText={helperText ?? count}
    >
      {(control) => (
        <textarea
          {...textareaProps}
          {...control}
          aria-invalid={control['aria-invalid'] ?? ariaInvalid}
          ref={textareaRef}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          required={required}
          disabled={disabled}
          onChange={(event) => {
            setTyped(event.target.value)
            onChange?.(event)
          }}
        />
      )}
    </Field>
  )
}
