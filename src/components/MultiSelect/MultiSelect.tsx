import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
} from 'react'
import {
  Field,
  type AccessibleName,
  type FieldProps,
} from '@/components/InputText'
import { Search } from '@/components/Search'
import {
  CheckIcon,
  ChevronIcon,
  CollapsedIcon,
  ExpandedIcon,
  RemoveIcon,
  SearchIcon,
} from './icons'
import {
  checkState,
  disabledValues,
  enabledLeavesOf,
  leavesOf,
  toggle,
  visibleRows,
  type MultiSelectOption,
  type Row,
} from './tree'
import './MultiSelect.css'

export type MultiSelectProps = Omit<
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
    options: readonly MultiSelectOption[]
    /** The chosen values. In a tree, only those of options without children. */
    value?: readonly string[]
    defaultValue?: readonly string[]
    onValueChange?: (value: string[]) => void
    defaultExpanded?: readonly string[]
    size?: 'normal' | 'large'
    placeholder?: string
    required?: boolean
    filterable?: boolean
    emptyText?: string
  }

export function MultiSelect({
  options,
  value,
  defaultValue = [],
  onValueChange,
  defaultExpanded = [],
  size = 'normal',
  placeholder = 'Select',
  filterable = true,
  emptyText = 'No options',
  label,
  corner,
  suffix,
  leftIcon = <SearchIcon />,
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
}: MultiSelectProps) {
  const baseId = useId()
  const listId = `${baseId}-list`
  const valueId = `${baseId}-value`
  const [picked, setPicked] = useState<readonly string[]>(defaultValue)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('')
  const [opened, setOpened] = useState(() => new Set(defaultExpanded))

  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  useImperativeHandle(ref, () => button.current!, [])
  const filter = useRef<HTMLInputElement>(null)

  const current = value ?? picked
  const chosen = new Set(current)
  const locked = new Set(disabledValues(options))
  const chips = options.flatMap(leavesOf).filter((o) => chosen.has(o.value))
  const tree = options.some((option) => option.children?.length)
  const expanded = open && !disabled
  const rows = visibleRows(options, opened, query.trim().toLowerCase())
  const enabled = rows.filter((row) => !locked.has(row.option.value))
  const highlighted =
    enabled.find((row) => row.option.value === active) ?? enabled[0]
  const rowId = (row: Row) => `${baseId}-row-${row.option.value}`
  const activeId = expanded && highlighted ? rowId(highlighted) : undefined
  const listName = typeof label === 'string' ? label : (ariaLabel ?? 'Options')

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
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [expanded])

  function show() {
    setQuery('')
    setActive('')
    setOpen(true)
  }

  function close() {
    setOpen(false)
    button.current?.focus()
  }

  function change(next: string[]) {
    setPicked(next)
    onValueChange?.(next)
  }

  function tick(option: MultiSelectOption) {
    if (locked.has(option.value) || enabledLeavesOf(option).length === 0) return
    change(toggle(option, current))
  }

  function expand(option: MultiSelectOption, to: boolean) {
    const next = new Set(opened)
    if (to) next.add(option.value)
    else next.delete(option.value)
    setOpened(next)
  }

  /** Keys shared by the field and the search box. */
  function handleKey(event: KeyboardEvent) {
    const typing = event.target === filter.current
    if (!expanded) {
      if (!['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) return
      show()
    } else {
      if (event.key === 'Tab') {
        // The search box is about to go, so Tab carries on from the field.
        if (typing) button.current?.focus()
        return setOpen(false)
      }
      const at = highlighted ? enabled.indexOf(highlighted) : -1
      const moves: Record<string, number> = {
        ArrowDown: Math.min(at + 1, enabled.length - 1),
        ArrowUp: Math.max(at - 1, 0),
        Home: 0,
        End: enabled.length - 1,
      }
      // While there is search text, these keys belong to the text cursor.
      const caret = typing && query !== ''
      if (event.key in moves && !(caret && /Home|End/.test(event.key))) {
        setActive(enabled[moves[event.key]]?.option.value ?? '')
      } else if (event.key === 'ArrowRight' && !caret && tree) {
        if (highlighted?.expanded === false) expand(highlighted.option, true)
        else if (highlighted?.expanded) {
          setActive(enabled[at + 1]?.option.value ?? '')
        }
      } else if (event.key === 'ArrowLeft' && !caret && tree) {
        if (highlighted?.expanded) expand(highlighted.option, false)
        else if (highlighted?.parent) setActive(highlighted.parent.value)
      } else if (event.key === 'Enter' || (event.key === ' ' && !caret)) {
        if (highlighted) tick(highlighted.option)
      } else if (event.key === 'Escape') {
        // The first Escape clears the search text.
        if (caret) return
        close()
      } else return
    }
    event.preventDefault()
    event.stopPropagation()
  }

  const popup = expanded && (
    <div
      className="multi-select__panel"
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
        className="multi-select__list"
        role={tree ? 'tree' : 'listbox'}
        id={listId}
        aria-label={listName}
        aria-multiselectable
      >
        {rows.map((row) => {
          const state = checkState(row.option, chosen)
          return (
            <li
              key={row.option.value}
              id={rowId(row)}
              className={[
                'multi-select__option',
                state === 'checked' && 'multi-select__option--checked',
                row === highlighted && 'multi-select__option--active',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{ '--level': row.level } as CSSProperties}
              role={tree ? 'treeitem' : 'option'}
              aria-label={row.option.label}
              aria-disabled={locked.has(row.option.value) || undefined}
              {...(tree
                ? {
                    'aria-checked':
                      state === 'mixed' ? 'mixed' : state === 'checked',
                    'aria-expanded': row.expanded,
                    'aria-level': row.level + 1,
                    'aria-posinset': row.position,
                    'aria-setsize': row.siblings,
                  }
                : { 'aria-selected': state === 'checked' })}
              onMouseEnter={() =>
                !locked.has(row.option.value) && setActive(row.option.value)
              }
              onClick={() => tick(row.option)}
            >
              {tree && (
                // Mouse only; the keyboard uses Left and Right.
                <span
                  className="multi-select__toggle"
                  aria-hidden="true"
                  onClick={(event) => {
                    if (row.expanded === undefined) return
                    event.stopPropagation()
                    expand(row.option, !row.expanded)
                  }}
                >
                  {row.expanded === true && <ExpandedIcon />}
                  {row.expanded === false && <CollapsedIcon />}
                </span>
              )}
              <span
                className={`multi-select__box multi-select__box--${state}`}
                aria-hidden="true"
              >
                {state === 'checked' && <CheckIcon />}
              </span>
              <span className="multi-select__text">{row.option.label}</span>
            </li>
          )
        })}
      </ul>
      {rows.length === 0 && (
        <p className="multi-select__empty" role="status">
          {emptyText}
        </p>
      )}
    </div>
  )

  return (
    <div
      ref={root}
      className={['multi-select', className].filter(Boolean).join(' ')}
      onBlur={(event) => {
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next)) setOpen(false)
      }}
    >
      <Field
        kind={size}
        {...{ label, corner, suffix, leftIcon, helperText, error, success }}
        {...{ id, required, disabled, popup }}
        describedBy={
          [describedBy, chips.length > 0 && valueId]
            .filter(Boolean)
            .join(' ') || undefined
        }
        rightIcon={<ChevronIcon />}
      >
        {(control) => (
          <div className="multi-select__value">
            {chips.length > 0 && (
              <ul className="multi-select__chips" aria-label="Chosen">
                {chips.map((chip) => (
                  <li key={chip.value} className="multi-select__chip">
                    {chip.icon}
                    <span className="multi-select__chip-text">
                      {chip.label}
                    </span>
                    {!disabled && !locked.has(chip.value) && (
                      <button
                        type="button"
                        className="multi-select__remove"
                        aria-label={`Remove ${chip.label}`}
                        onClick={() => {
                          change(current.filter((v) => v !== chip.value))
                          button.current?.focus()
                        }}
                      >
                        <RemoveIcon />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <button
              {...buttonProps}
              {...control}
              ref={button}
              type="button"
              className={`${control.className} multi-select__trigger`}
              role="combobox"
              aria-label={ariaLabel}
              aria-haspopup={tree ? 'tree' : 'listbox'}
              aria-expanded={expanded}
              aria-controls={expanded ? listId : undefined}
              aria-activedescendant={filterable ? undefined : activeId}
              aria-required={required || undefined}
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
              {chips.length === 0 && placeholder}
            </button>
            {/* Read after the field's name. */}
            <span id={valueId} hidden>
              {chips.map((chip) => chip.label).join(', ')}
            </span>
          </div>
        )}
      </Field>
      {name &&
        current.map((v) => (
          <input
            key={v}
            type="hidden"
            name={name}
            value={v}
            disabled={disabled}
          />
        ))}
    </div>
  )
}
