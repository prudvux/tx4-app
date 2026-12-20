import { resultGroups, steps, type Parameter } from './parameters'

/** What the user has set, by parameter id. */
export type Values = {
  text: Record<string, string>
  unit: Record<string, string>
  tags: Record<string, string[]>
  /** Result groups that are switched on. */
  groups: Record<string, boolean>
  /** Results ticked within a group. */
  results: Record<string, boolean>
}

export function initialValues(): Values {
  const values: Values = {
    text: {},
    unit: {},
    tags: {},
    groups: {},
    results: {},
  }
  const parameters: Parameter[] = [
    ...steps.flatMap((step) => [...step.parameters, ...step.advanced]),
    ...resultGroups.flatMap((group) => group.parameters),
  ]
  for (const parameter of parameters) {
    if (parameter.kind === 'tags') values.tags[parameter.id] = parameter.value
    else values.text[parameter.id] = parameter.value
    if (parameter.kind === 'quantity')
      values.unit[parameter.id] = parameter.unit
  }
  for (const group of resultGroups)
    for (const result of group.results)
      values.results[result.id] = Boolean(result.selected)
  return values
}

// The size of each unit in mm or N; units of one kind convert into each other.
const scales: Record<string, number>[] = [
  { nm: 1e-6, µm: 1e-3, mm: 1, cm: 10, m: 1000, in: 25.4 },
  { N: 1, kN: 1000 },
]

/** The same quantity in another unit. Text that is no number stays as typed. */
export function convert(value: string, from: string, to: string) {
  const scale = scales.find((units) => from in units && to in units)
  const number = Number(value)
  if (!scale || value.trim() === '' || !Number.isFinite(number)) return value
  return String(Number(((number * scale[from]) / scale[to]).toPrecision(6)))
}

/**
 * The grips must start at least twice the gage length apart, or there is no
 * room between them for the extensometer.
 */
export function hasSeparationConflict(values: Values) {
  const mm = (id: string) =>
    Number(convert(values.text[id], values.unit[id], 'mm'))
  const separation = mm('gripSeparation')
  const gage = mm('gageLength')
  return separation > 0 && gage > 0 && separation < 2 * gage
}
