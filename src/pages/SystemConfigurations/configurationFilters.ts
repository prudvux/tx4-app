import {
  formatDateTime,
  type SystemConfiguration,
} from './systemConfigurationsData'

const day = (iso: string) => formatDateTime(iso).split(',')[0]!

export const filterFields = [
  ['title', 'System Configuration', (c: SystemConfiguration) => c.title],
  ['fmax', 'Fmax', (c: SystemConfiguration) => c.fmax],
  ['range', 'Calibrated Range', (c: SystemConfiguration) => c.calibratedRange],
  ['created', 'Creation Date', (c: SystemConfiguration) => day(c.created)],
  ['modified', 'Last Modified', (c: SystemConfiguration) => day(c.modified)],
  ['author', 'Modified by', (c: SystemConfiguration) => c.author],
] as const

export type Filters = {
  /** Chosen value by field; a missing or empty one means all. */
  values: Partial<Record<(typeof filterFields)[number][0], string>>
  activeOnly: boolean
}

export const noFilters: Filters = { values: {}, activeOnly: false }

export const countFilters = ({ values, activeOnly }: Filters) =>
  Object.values(values).filter(Boolean).length + Number(activeOnly)

export const sameFilters = (a: Filters, b: Filters) =>
  a.activeOnly === b.activeOnly &&
  filterFields.every(([key]) => (a.values[key] ?? '') === (b.values[key] ?? ''))

export function matches(configuration: SystemConfiguration, filters: Filters) {
  if (filters.activeOnly && !configuration.active) return false
  return filterFields.every(([key, , read]) => {
    const wanted = filters.values[key]
    return !wanted || read(configuration) === wanted
  })
}
