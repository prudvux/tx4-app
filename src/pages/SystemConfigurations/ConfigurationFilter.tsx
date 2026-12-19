import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '@/components/Button'
import { Checkbox } from '@/components/Checkbox'
import { FilterPanel } from '@/components/FilterPanel'
import { Icon } from '@/components/Icon'
import { Select } from '@/components/Select'
import {
  countFilters,
  filterFields,
  noFilters,
  sameFilters,
  type Filters,
} from './configurationFilters'
import type { SystemConfiguration } from './systemConfigurationsData'

/** The filter button and the panel it opens. */
export function ConfigurationFilter({
  configurations,
  filters,
  onApply,
}: {
  configurations: readonly SystemConfiguration[]
  filters: Filters
  onApply: (filters: Filters) => void
}) {
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState(filters)
  const applied = countFilters(filters)

  useEffect(() => {
    if (!open) return
    const outside = (event: Event) => {
      if (!root.current!.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  return (
    <div
      ref={root}
      className="configuration-filter"
      onKeyDown={(event) => {
        // A select inside takes the first Escape to close its own list.
        if (event.key !== 'Escape' || !open || event.defaultPrevented) return
        setOpen(false)
        root.current!.querySelector('button')?.focus()
      }}
    >
      <Button
        iconOnly
        severity="secondary"
        className="configuration-filter__button"
        aria-label={applied ? `Filter, ${applied} applied` : 'Filter'}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        icon={<Icon name="system/filter" />}
        onClick={() => {
          setDraft(filters)
          setOpen(!open)
        }}
      />
      {open && (
        <FilterPanel
          id={id}
          className="configuration-filter__panel"
          title="Filter options"
          clearLabel="Reset"
          applyLabel="Apply filters"
          clearDisabled={!countFilters(draft) && !applied}
          applyDisabled={sameFilters(draft, filters)}
          onClear={() => {
            setDraft(noFilters)
            onApply(noFilters)
          }}
          onApply={() => {
            onApply(draft)
            setOpen(false)
          }}
        >
          {filterFields.map(([key, label, read]) => (
            <div key={key} className="configuration-filter__field">
              <span title={label}>{label}</span>
              <Select
                aria-label={label}
                value={draft.values[key] ?? ''}
                options={[
                  { value: '', label: 'All' },
                  ...[...new Set(configurations.map(read))].map((value) => ({
                    value,
                    label: value,
                  })),
                ]}
                onValueChange={(value) =>
                  setDraft({
                    ...draft,
                    values: { ...draft.values, [key]: value },
                  })
                }
              />
            </div>
          ))}
          <Checkbox
            label="Show tests with active system configuration"
            checked={draft.activeOnly}
            onChange={(event) =>
              setDraft({ ...draft, activeOnly: event.target.checked })
            }
          />
        </FilterPanel>
      )}
    </div>
  )
}
