import { useImperativeHandle, useRef } from 'react'
import {
  InputText,
  useCurrentValue,
  type AccessibleName,
  type InputTextBaseProps,
} from '@/components/InputText'
import { ClearIcon, SpinnerIcon } from './icons'
import './Search.css'

export type SearchProps = Omit<
  InputTextBaseProps,
  'type' | 'value' | 'defaultValue' | 'rightIcon'
> &
  AccessibleName & {
    value?: string
    defaultValue?: string
    loading?: boolean
    onSearch?: (value: string) => void
    onClear?: () => void
    clearLabel?: string
    loadingPlaceholder?: string
  }

/** Sets the value the way typing does, so React's onChange fires. */
function emptyInput(input: HTMLInputElement) {
  Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    'value',
  )?.set?.call(input, '')
  input.dispatchEvent(new Event('input', { bubbles: true }))
}

export function Search({
  loading = false,
  onSearch,
  onClear,
  clearLabel = 'Clear search',
  loadingPlaceholder = 'Searching...',
  className,
  ref,
  value,
  defaultValue,
  placeholder = 'Search',
  disabled,
  readOnly,
  onChange,
  onKeyDown,
  ...inputProps
}: SearchProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => inputRef.current!, [])
  const [current, setTyped] = useCurrentValue(inputRef, value, defaultValue)

  const editable = !disabled && !readOnly
  const clearable = editable && !loading && current !== ''

  function clear() {
    const input = inputRef.current!
    emptyInput(input)
    input.focus()
    onClear?.()
  }

  return (
    <InputText
      {...inputProps}
      ref={inputRef}
      type="search"
      className={['search', className].filter(Boolean).join(' ')}
      value={value}
      defaultValue={defaultValue}
      placeholder={loading ? loadingPlaceholder : placeholder}
      disabled={disabled}
      readOnly={readOnly}
      aria-busy={loading || undefined}
      onChange={(event) => {
        setTyped(event.target.value)
        onChange?.(event)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || event.nativeEvent.isComposing) return
        if (event.key === 'Enter') onSearch?.(event.currentTarget.value)
        // Only swallow Escape when it clears, so a dialog can still close.
        if (event.key === 'Escape' && editable && current !== '') {
          event.preventDefault()
          event.stopPropagation()
          clear()
        }
      }}
      rightIcon={
        <>
          {loading && <SpinnerIcon />}
          {clearable && (
            <button
              type="button"
              className="search__clear"
              aria-label={clearLabel}
              onClick={clear}
            >
              <ClearIcon />
            </button>
          )}
          <span className="search__status" role="status">
            {loading ? loadingPlaceholder : ''}
          </span>
        </>
      }
    />
  )
}
