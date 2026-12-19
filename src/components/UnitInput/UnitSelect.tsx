import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

export function UnitSelect({
  units,
  unit,
  label,
  valueId,
  disabled,
  onSelect,
}: {
  units: readonly string[]
  unit: string
  label: string
  /** Id for the unit text, so the value field can be described by it. */
  valueId: string
  disabled: boolean
  onSelect: (unit: string) => void
}) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const expanded = open && !disabled

  const options = () => [...(list.current?.children ?? [])] as HTMLElement[]

  useEffect(() => {
    if (!expanded) return
    const all = options()
    const selected = all.find((o) => o.getAttribute('aria-selected') === 'true')
    ;(selected ?? all[0])?.focus()
  }, [expanded])

  function close() {
    setOpen(false)
    button.current?.focus()
  }

  function choose(next: string) {
    close()
    if (next !== unit) onSelect(next)
  }

  function onListKeyDown(event: KeyboardEvent) {
    const all = options()
    const at = all.indexOf(event.target as HTMLElement)
    const moves: Record<string, number> = {
      ArrowDown: Math.min(at + 1, all.length - 1),
      ArrowUp: Math.max(at - 1, 0),
      Home: 0,
      End: all.length - 1,
    }
    if (event.key in moves) all[moves[event.key]]?.focus()
    else if (event.key === 'Enter' || event.key === ' ') choose(units[at])
    else if (event.key === 'Escape') close()
    else return
    // Handled here, so a surrounding dialog or form does not react too.
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <div
      className="unit-input__select"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={button}
        type="button"
        className="unit-input__button"
        aria-label={`${label}: ${unit}`}
        aria-haspopup="listbox"
        aria-expanded={expanded}
        disabled={disabled}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
          event.preventDefault()
          setOpen(true)
        }}
      >
        <span id={valueId}>{unit}</span>
        <svg
          viewBox="0 0 8 4"
          width="8"
          height="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          overflow="visible"
          aria-hidden="true"
        >
          <path d="M0 0L4 4L8 0" />
        </svg>
      </button>
      {expanded && (
        <ul
          ref={list}
          className="unit-input__menu"
          role="listbox"
          aria-label={label}
          onKeyDown={onListKeyDown}
        >
          {units.map((option) => (
            <li
              key={option}
              className="unit-input__option"
              role="option"
              aria-selected={option === unit}
              tabIndex={-1}
              onClick={() => choose(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
