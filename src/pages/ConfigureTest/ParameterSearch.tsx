import { useId, useState, type KeyboardEvent } from 'react'
import { Search } from '@/components/Search'
import { Tag } from '@/components/Tag'
import type { SearchEntry } from './searchIndex'

// The design's recent searches, until the app remembers its own.
const firstRecent = ['preload', 'clampingPressure', 'closingReference']

export type ParameterSearchProps = {
  entries: SearchEntry[]
  onSelect: (entry: SearchEntry) => void
}

/** Finds any parameter or result and takes the user to where it is set. */
export function ParameterSearch({ entries, onSelect }: ParameterSearchProps) {
  const listId = useId()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [recent, setRecent] = useState(firstRecent)

  const text = query.trim().toLowerCase()
  const matches = text
    ? entries.filter((entry) => entry.label.toLowerCase().includes(text))
    : recent.flatMap((id) => entries.filter((entry) => entry.id === id))

  function choose(entry: SearchEntry) {
    setRecent([entry.id, ...recent.filter((id) => id !== entry.id)].slice(0, 3))
    setQuery('')
    setOpen(false)
    onSelect(entry)
  }

  function handleKeyDown(event: KeyboardEvent) {
    const count = matches.length
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
      const step = event.key === 'ArrowDown' ? 1 : -1
      if (!count) return
      setActive(
        active < 0 && step < 0 ? count - 1 : (active + step + count) % count,
      )
    } else if (event.key === 'Enter' && open && matches[active]) {
      event.preventDefault()
      choose(matches[active])
    } else if (event.key === 'Escape') {
      setOpen(false)
    }
  }

  return (
    <div
      className="parameter-search"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <Search
        role="combobox"
        aria-label="Search by results or parameters"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={
          open && matches[active] ? `${listId}-${active}` : undefined
        }
        autoComplete="off"
        placeholder="Search by results or parameters"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
          setActive(-1)
        }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onKeyDown={handleKeyDown}
      />
      {open && (
        <div className="parameter-search__popup">
          {!text && (
            <p className="parameter-search__heading">Recent searches</p>
          )}
          <ul id={listId} role="listbox" aria-label="Search results">
            {matches.map((entry, index) => (
              <li
                key={`${entry.type}-${entry.label}`}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === active}
                className="parameter-search__option"
                // Keeps focus in the field until the choice is made.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(entry)}
              >
                <span>{entry.label}</span>
                <span>{entry.value}</span>
                <span className="parameter-search__path">{entry.path}</span>
                {text && <Tag>{entry.type}</Tag>}
                {entry.unavailable && (
                  <span className="parameter-search__why">
                    {entry.unavailable}
                  </span>
                )}
              </li>
            ))}
          </ul>
          {text && matches.length === 0 && (
            <p className="parameter-search__none" role="status">
              No match found
            </p>
          )}
        </div>
      )}
    </div>
  )
}
