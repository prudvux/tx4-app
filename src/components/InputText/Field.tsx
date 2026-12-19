import { useId, type ReactNode } from 'react'
import { AsteriskIcon, ErrorIcon, SuccessIcon } from './icons'
import './InputText.css'

/** The field needs a visible label or an ARIA name. */
export type AccessibleName =
  | { label: ReactNode; 'aria-label'?: string; 'aria-labelledby'?: string }
  | { label?: undefined; 'aria-label': string; 'aria-labelledby'?: string }
  | { label?: undefined; 'aria-label'?: string; 'aria-labelledby': string }

export type FieldProps = {
  corner?: 'default' | 'sharp'
  suffix?: ReactNode
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  helperText?: ReactNode
  error?: boolean | string
  success?: boolean | string
}

type ControlProps = {
  id: string
  className: string
  'aria-invalid'?: true
  'aria-describedby'?: string
}

/** The label, box and message around an input or textarea. */
export function Field({
  kind,
  label,
  corner = 'default',
  suffix,
  leftIcon,
  rightIcon,
  helperText,
  error = false,
  success = false,
  id,
  required,
  disabled,
  describedBy,
  className,
  popup,
  children,
}: FieldProps & {
  kind: 'normal' | 'large' | 'textarea'
  label?: ReactNode
  id?: string
  required?: boolean
  disabled?: boolean
  describedBy?: string
  className?: string
  /** Content that opens under the field, such as a list of options. */
  popup?: ReactNode
  children: (control: ControlProps) => ReactNode
}) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const suffixId = `${inputId}-suffix`
  const messageId = `${inputId}-message`

  const invalid = Boolean(error)
  const tone = invalid ? 'error' : success ? 'success' : null
  const status = invalid ? error : success
  const message = typeof status === 'string' && status !== '' ? status : null
  const below = message ?? helperText

  const classes = [
    'input-text',
    `input-text--${kind}`,
    corner === 'sharp' && 'input-text--sharp',
    tone && `input-text--${tone}`,
    disabled && 'input-text--disabled',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      {label && (
        <div className="input-text__label-row">
          <label className="input-text__label" htmlFor={inputId}>
            {label}
          </label>
          {required && <AsteriskIcon />}
        </div>
      )}
      <div className="input-text__field">
        {leftIcon}
        {children({
          id: inputId,
          className: 'input-text__control',
          'aria-invalid': invalid || undefined,
          'aria-describedby':
            [describedBy, suffix && suffixId, below && messageId]
              .filter(Boolean)
              .join(' ') || undefined,
        })}
        {suffix && (
          <span className="input-text__suffix" id={suffixId}>
            {suffix}
          </span>
        )}
        {rightIcon}
      </div>
      {popup && <div className="input-text__popup">{popup}</div>}
      {below && (
        <div
          className={`input-text__below${message ? ' input-text__below--message' : ''}`}
          id={messageId}
        >
          {message && (tone === 'error' ? <ErrorIcon /> : <SuccessIcon />)}
          <span>{below}</span>
        </div>
      )}
    </div>
  )
}
