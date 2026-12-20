import { resultGroups, steps, type Parameter, type StepId } from './parameters'
import type { Values } from './values'

export type SearchEntry = {
  /** The parameter or result to focus, or the group whose switch to focus. */
  id: string
  label: string
  type: 'Parameter' | 'Result'
  step: StepId
  /** Where it is, for the user. */
  path: string
  /** It sits in the drawer. */
  advanced: boolean
  group?: string
  value?: string
  /** Why it cannot be used yet. */
  unavailable?: string
}

/** Everything that can be searched for, hidden parameters included. */
export function searchEntries(values: Values): SearchEntry[] {
  const valueOf = ({ id, kind }: Parameter) =>
    kind === 'tags'
      ? undefined
      : [values.text[id], values.unit[id]].filter(Boolean).join(' ')

  const entries: SearchEntry[] = []
  for (const step of steps) {
    for (const [advanced, parameters] of [
      [false, step.parameters],
      [true, step.advanced],
    ] as const) {
      for (const parameter of parameters) {
        entries.push({
          id: parameter.id,
          label: parameter.label,
          type: 'Parameter',
          step: step.id,
          path: advanced ? `${step.title} > Advanced Parameter` : step.title,
          advanced,
          value: valueOf(parameter),
        })
      }
    }
  }
  for (const group of resultGroups) {
    const on = Boolean(values.groups[group.id])
    const shared = {
      step: 'results' as const,
      path: `Results & Evaluation > ${group.label}`,
      advanced: on,
      group: group.id,
      unavailable: on ? undefined : `Not calculated: switch on ${group.label}.`,
    }
    for (const result of group.results) {
      entries.push({
        ...shared,
        id: on ? result.id : group.id,
        label: result.label,
        type: 'Result',
      })
    }
    for (const parameter of group.parameters) {
      // One also listed under a step is found there.
      if (entries.some((entry) => entry.label === parameter.label)) continue
      entries.push({
        ...shared,
        id: on ? parameter.id : group.id,
        label: parameter.label,
        type: 'Parameter',
        value: valueOf(parameter),
      })
    }
  }
  return entries
}
