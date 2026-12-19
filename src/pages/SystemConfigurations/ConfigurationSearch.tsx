import { useId, useState, type ReactNode } from 'react'
import { Search } from '@/components/Search'
import {
  formatDateTime,
  type SystemConfiguration,
} from './systemConfigurationsData'

/** The matched letters in bold. */
function marked(title: string, needle: string): ReactNode {
  const at = title.toLowerCase().indexOf(needle)
  if (!needle || at < 0) return title
  const end = at + needle.length
  return (
    <>
      {title.slice(0, at)}
      <strong>{title.slice(at, end)}</strong>
      {title.slice(end)}
    </>
  )
}

/** The search field, with its results in a list underneath. */
export function ConfigurationSearch({
  configurations,
  onQueryChange,
  onPick,
}: {
  configurations: readonly SystemConfiguration[]
  /** The text changed by typing or clearing. */
  onQueryChange: () => void
  onPick: (configuration: SystemConfiguration) => void
}) {
  const id = useId()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  const needle = query.trim().toLowerCase()
  const results = needle
    ? configurations.filter((c) => c.title.toLowerCase().includes(needle))
    : []
  const shown = open && needle !== ''
  const activeId = shown && results[active] ? `${id}-${active}` : undefined

  function pick(configuration: SystemConfiguration) {
    setQuery(configuration.title)
    setOpen(false)
    onPick(configuration)
  }

  function move(to: number) {
    setActive(to)
    document
      .getElementById(`${id}-${to}`)
      ?.scrollIntoView?.({ block: 'nearest' })
  }

  return (
    <div
      className="configuration-search"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <Search
        aria-label="Search machine setups"
        placeholder="Search machine setups"
        role="combobox"
        aria-expanded={shown}
        aria-controls={shown ? `${id}-list` : undefined}
        aria-activedescendant={activeId}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setActive(0)
          setOpen(true)
          onQueryChange()
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (!shown) return
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            const step = event.key === 'ArrowDown' ? 1 : -1
            if (results.length)
              move((active + step + results.length) % results.length)
          } else if (event.key === 'Enter' && results[active]) {
            event.preventDefault()
            pick(results[active])
          } else if (event.key === 'Escape') {
            event.preventDefault()
            setOpen(false)
          }
        }}
      />
      {shown && (
        <div
          className="configuration-search__panel"
          // Keeps focus in the field while the panel is pressed.
          onMouseDown={(event) => event.preventDefault()}
        >
          <p className="configuration-search__heading" id={`${id}-heading`}>
            Search results
          </p>
          <ul
            className="configuration-search__list"
            role="listbox"
            id={`${id}-list`}
            aria-labelledby={`${id}-heading`}
          >
            {results.map((result, index) => (
              <li
                key={result.id}
                id={`${id}-${index}`}
                className="configuration-search__result"
                role="option"
                aria-selected={index === active}
                onMouseEnter={() => setActive(index)}
                onClick={() => pick(result)}
              >
                <span className="configuration-search__title">
                  {marked(result.title, needle)}
                </span>
                <span className="configuration-search__meta">
                  <span>Machine Setup</span>
                  <span>
                    {formatDateTime(result.modified)} • {result.author}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          {results.length === 0 && (
            <p className="configuration-search__none" role="status">
              No machine setups match
            </p>
          )}
        </div>
      )}
    </div>
  )
}
