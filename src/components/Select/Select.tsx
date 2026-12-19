import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import {
  Field,
  type AccessibleName,
  type FieldProps,
} from '@/components/InputText'
import { Search } from '@/components/Search'
import { ChevronIcon, SearchIcon } from './icons'
import './Select.css'

export type SelectOption = {
  value: string
  label: string
  disabled?: boolean
}

export type SelectProps = Omit<
  ComponentProps<'button'>,
  | 'value'
  | 'defaultValue'
  | 'children'
  | 'type'
  | 'aria-label'
  | 'aria-labelledby'
> &
  Omit<FieldProps, 'rightIcon'> &
  AccessibleName & {
    options: readonly SelectOption[]
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    size?: 'normal' | 'large'
    /** Where the list opens. Use `top` near the bottom of a container. */
    placement?: 'bottom' | 'top'
    placeholder?: string
    required?: boolean
    filterable?: boolean
    emptyText?: string
    /** Replaces the chevron at the end of the field. */
    indicator?: ReactNode
  }

export function Select({
  options,
  value,
  defaultValue = '',
  onValueChange,
  size = 'normal',
  placement = 'bottom',
  placeholder = 'Select',
  filterable = false,
  emptyText = 'No options',
  indicator = <ChevronIcon />,
  label,
  corner,
  suffix,
  leftIcon,
  helperText,
  error,
  success,
  className,
  id,
  name,
  required,
  disabled,
  ref,
  onClick,
  onKeyDown,
  'aria-label': ariaLabel,
  'aria-describedby': describedBy,
  ...buttonProps
}: SelectProps) {
  const listId = useId()
  const [picked, setPicked] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('')

  const button = useRef<HTMLButtonElement>(null)
  useImperativeHandle(ref, () => button.current!, [])
  const filter = useRef<HTMLInputElement>(null)

  const current = value ?? picked
  const selected = options.find((o) => o.value === current)
  const expanded = open && !disabled
  const needle = query.trim().toLowerCase()
  const shown = options.filter((o) => o.label.toLowerCase().includes(needle))
  const enabled = shown.filter((o) => !o.disabled)
  // The highlighted option, falling back when filtering removes it.
  const highlighted =
    enabled.find((o) => o.value === active) ??
    enabled.find((o) => o.value === current) ??
    enabled[0]
  const optionId = (option: SelectOption) =>
    `${listId}-${options.indexOf(option)}`
  const activeId = expanded && highlighted ? optionId(highlighted) : undefined

  useEffect(() => {
    if (expanded && filterable) filter.current?.focus()
  }, [expanded, filterable])

  useEffect(() => {
    if (activeId) {
      document.getElementById(activeId)?.scrollIntoView?.({ block: 'nearest' })
    }
  }, [activeId])

  // Safari does not focus a clicked button, so blur alone would miss clicks
  // elsewhere.
  useEffect(() => {
    if (!expanded) return
    const outside = (event: PointerEvent) => {
      const root = button.current?.closest('.select')
      if (!root?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [expanded])

  function show() {
    setQuery('')
    setActive(current)
    setOpen(true)
  }

  function close() {
    setOpen(false)
    button.current?.focus()
  }

  function choose(option: SelectOption) {
    if (option.disabled) return
    close()
    if (option.value === current) return
    setPicked(option.value)
    onValueChange?.(option.value)
  }

  /** Keys shared by the field and the search box. */
  function handleKey(event: KeyboardEvent) {
    if (!expanded) {
      if (!['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) return
      show()
    } else {
      const at = highlighted ? enabled.indexOf(highlighted) : -1
      const moves: Record<string, number> = {
        ArrowDown: Math.min(at + 1, enabled.length - 1),
        ArrowUp: Math.max(at - 1, 0),
        Home: 0,
        End: enabled.length - 1,
      }
      const typing = event.target === filter.current
      if (event.key === 'Tab') {
        // The search box is about to go, so Tab carries on from the field.
        if (typing) button.current?.focus()
        return setOpen(false)
      }
      // In the search box, Home and End move the caret.
      if (event.key in moves && !(typing && /Home|End/.test(event.key))) {
        setActive(enabled[moves[event.key]]?.value ?? '')
      } else if (event.key === 'Enter' || (event.key === ' ' && !typing)) {
        if (highlighted) choose(highlighted)
      } else if (event.key === 'Escape') {
        // The first Escape clears the search text.
        if (typing && query !== '') return
        close()
      } else if (!typing && event.key.length === 1) {
        const letter = event.key.toLowerCase()
        const next = [...enabled.slice(at + 1), ...enabled.slice(0, at + 1)]
        const match = next.find((o) => o.label.toLowerCase().startsWith(letter))
        if (match) setActive(match.value)
      } else return
    }
    event.preventDefault()
    event.stopPropagation()
  }

  const popup = expanded && (
    <div
      className={`select__panel select__panel--${placement} select__panel--${size}`}
      // Keeps focus where it is when the panel is clicked.
      onMouseDown={(event) => {
        if (!(event.target instanceof HTMLInputElement)) event.preventDefault()
      }}
    >
      {filterable && (
        <Search
          ref={filter}
          role="combobox"
          aria-label="Search options"
          aria-controls={listId}
          aria-expanded
          aria-activedescendant={activeId}
          leftIcon={<SearchIcon />}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKey}
        />
      )}
      <ul
        className="select__list"
        role="listbox"
        id={listId}
        aria-label={
          typeof label === 'string' ? label : (ariaLabel ?? 'Options')
        }
      >
        {shown.map((option) => (
          <li
            key={option.value}
            id={optionId(option)}
            className={`select__option${option === highlighted ? ' select__option--active' : ''}`}
            role="option"
            aria-selected={option.value === current}
            aria-disabled={option.disabled || undefined}
            onMouseEnter={() => !option.disabled && setActive(option.value)}
            onClick={() => choose(option)}
          >
            {option.label}
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <p className="select__empty" role="status">
          {emptyText}
        </p>
      )}
    </div>
  )

  return (
    <div
      className={['select', className].filter(Boolean).join(' ')}
      onBlur={(event) => {
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next)) setOpen(false)
      }}
    >
      <Field
        kind={size}
        {...{ label, corner, suffix, leftIcon, helperText, error, success }}
        {...{ id, required, disabled, describedBy, popup }}
        rightIcon={indicator}
      >
        {(control) => (
          <button
            {...buttonProps}
            {...control}
            ref={button}
            type="button"
            className={`${control.className} select__trigger`}
            role="combobox"
            aria-label={ariaLabel}
            aria-haspopup="listbox"
            aria-expanded={expanded}
            aria-controls={expanded ? listId : undefined}
            aria-activedescendant={filterable ? undefined : activeId}
            aria-required={required || undefined}
            data-empty={selected ? undefined : true}
            disabled={disabled}
            onClick={(event) => {
              onClick?.(event)
              if (event.defaultPrevented) return
              if (expanded) setOpen(false)
              else show()
            }}
            onKeyDown={(event) => {
              onKeyDown?.(event)
              if (!event.defaultPrevented) handleKey(event)
            }}
          >
            <span className="select__value">
              {selected?.label ?? placeholder}
            </span>
          </button>
        )}
      </Field>
      {name && (
        <input type="hidden" name={name} value={current} disabled={disabled} />
      )}
    </div>
  )
}
