import type { ReactNode } from 'react'

export type MultiSelectOption = {
  value: string
  label: string
  disabled?: boolean
  /** Shown before the label on the option's chip. */
  icon?: ReactNode
  /** Child options make the list a tree. */
  children?: readonly MultiSelectOption[]
}

export type CheckState = 'checked' | 'mixed' | 'unchecked'

export type Row = {
  option: MultiSelectOption
  level: number
  parent?: MultiSelectOption
  position: number
  siblings: number
  /** Undefined for a row with no children. */
  expanded?: boolean
}

/** The options without children under (or equal to) this one. */
export function leavesOf(option: MultiSelectOption): MultiSelectOption[] {
  return option.children?.length ? option.children.flatMap(leavesOf) : [option]
}

/** Leaves a click can change: not disabled, nor under a disabled option. */
export function enabledLeavesOf(
  option: MultiSelectOption,
): MultiSelectOption[] {
  if (option.disabled) return []
  return option.children?.length
    ? option.children.flatMap(enabledLeavesOf)
    : [option]
}

export function checkState(
  option: MultiSelectOption,
  chosen: ReadonlySet<string>,
): CheckState {
  const leaves = leavesOf(option)
  const count = leaves.filter((leaf) => chosen.has(leaf.value)).length
  if (count === 0) return 'unchecked'
  return count === leaves.length ? 'checked' : 'mixed'
}

/** The chosen values after ticking or unticking a row. */
export function toggle(
  option: MultiSelectOption,
  chosen: readonly string[],
): string[] {
  const targets = enabledLeavesOf(option).map((leaf) => leaf.value)
  const all = targets.every((value) => chosen.includes(value))
  return all
    ? chosen.filter((value) => !targets.includes(value))
    : [...chosen, ...targets.filter((value) => !chosen.includes(value))]
}

/**
 * The rows to show. While searching, a row shows if it or anything under it
 * matches, and parents are opened to reveal the matches.
 */
export function visibleRows(
  options: readonly MultiSelectOption[],
  opened: ReadonlySet<string>,
  search: string,
  level = 0,
  parent?: MultiSelectOption,
): Row[] {
  const hit = (option: MultiSelectOption): boolean =>
    option.label.toLowerCase().includes(search) ||
    Boolean(option.children?.some(hit))
  const shown = search ? options.filter(hit) : options

  return shown.flatMap((option, index) => {
    const children = option.children?.length ? option.children : undefined
    const expanded = children
      ? search !== '' || opened.has(option.value)
      : undefined
    const row = {
      option,
      level,
      parent,
      position: index + 1,
      siblings: shown.length,
      expanded,
    }
    if (!children || !expanded) return [row]
    // Under a parent that matches by name, everything shows.
    const below = option.label.toLowerCase().includes(search) ? '' : search
    return [row, ...visibleRows(children, opened, below, level + 1, option)]
  })
}

/** Disabled options, including everything under a disabled parent. */
export function disabledValues(
  options: readonly MultiSelectOption[],
  inherited = false,
): string[] {
  return options.flatMap((option) => {
    const disabled = inherited || Boolean(option.disabled)
    return [
      ...(disabled ? [option.value] : []),
      ...disabledValues(option.children ?? [], disabled),
    ]
  })
}
