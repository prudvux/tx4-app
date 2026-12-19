# MultiSelect

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=275-8262 (read 2026-12-17)

Row states other than those on the page were read from the local export
`OneX-Design-System.fig`, because Figma would not render the Search List Item set.

## Purpose and usage

Choosing several values from a flat list, or from a hierarchy (tree select). One value: Select.
Figma: "Type switches between flat and hierarchical lists."

## Anatomy

1. Label and asterisk (optional)
2. Field: search icon, chips or placeholder, unit (optional), chevron
3. Helper text or message (optional)
4. List panel: search box, rows (disclosure in trees, checkbox, label)

## Variants

| Property | Values                                  | Default      |
| -------- | --------------------------------------- | ------------ |
| Type     | Multi Select, Tree Select               | Multi Select |
| State    | Close, Hover, Filled, Open, Filled Open | Close        |

## Sizes

| Part       | Size                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| Field      | 42px, as InputText; Large follows InputText (not designed here)                                              |
| Chip       | `--spacing-50` / `--spacing-100` padding, `--radius-small`, 14px semibold, 16px icons, `--spacing-100` apart |
| List panel | `--spacing-150` padding, `--radius-medium`, 10px below the field                                             |
| Row        | 38px, `--spacing-100` / 6px padding, `--radius-medium`, 16px text                                            |
| Checkbox   | 18px box in 22px, `--radius-small`                                                                           |
| Disclosure | 16px                                                                                                         |
| Indent     | 8px more per level                                                                                           |

## Colours by variant and state

| Part     | State          | Background                       | Text / icon               | Border                          |
| -------- | -------------- | -------------------------------- | ------------------------- | ------------------------------- |
| Field    | open           | as InputText                     |                           | `--input-fields-border-pressed` |
| Chip     |                | `--colour-neutral-200`           | `#1e293b` (no token)      |                                 |
| Row      | hover          | `--input-fields-surface-hovered` | `--actions-text-heading`  |                                 |
| Row      | checked        | `--input-fields-surface-pressed` | `--actions-text-heading`  |                                 |
| Row      | disabled       |                                  | `--actions-text-disabled` |                                 |
| Checkbox | default        | `--actions-surface-default`      |                           | `--actions-border-default`      |
| Checkbox | hover          | `--actions-surface-default`      |                           | `--border-medium`               |
| Checkbox | checked, mixed | `--actions-surface-selected`     | `--actions-icon-default`  | `--border-focus`                |
| Checkbox | disabled       | `--actions-surface-disabled`     |                           | `--actions-border-disabled`     |

## Behaviour and accessibility

- The field is a `combobox` button. It opens a `listbox`, or a `tree` when options have children.
- The list stays open while ticking. Escape, Tab or a click elsewhere closes it.
- Up, Down, Home and End move; Enter or Space ticks; Left and Right close and open branches.
  While there is search text, Space, Left, Right, Home and End edit the text.
- A parent ticks or unticks all its enabled children and shows "mixed" when only some are ticked.
  Only options without children are values and chips.
- A disabled parent disables everything under it.
- Searching opens the branches that hold matches.
- Chips stay on one line and scroll. Each has a "Remove …" button. The chosen labels are the
  field's description.

## Component API

| Prop              | Type                  | Default        | Description                                                    |
| ----------------- | --------------------- | -------------- | -------------------------------------------------------------- |
| `options`         | `MultiSelectOption[]` |                | `{ value, label, disabled?, icon?, children? }`; values unique |
| `value`           | `string[]`            |                | Controlled                                                     |
| `defaultValue`    | `string[]`            | `[]`           |                                                                |
| `onValueChange`   | `(value) => void`     |                |                                                                |
| `defaultExpanded` | `string[]`            | `[]`           | Branches open at first                                         |
| `filterable`      | `boolean`             | `true`         | Search box in the list                                         |
| `placeholder`     | `string`              | `'Select'`     |                                                                |
| `emptyText`       | `string`              | `'No options'` |                                                                |
| `leftIcon`        | `ReactNode`           | search icon    | `null` removes it                                              |

`label`, `size`, `corner`, `suffix`, `helperText`, `error`, `success`, `required`, `disabled`,
`name`, `ref` and other `<button>` props work as in Select. `type` follows from the options.

## Open questions

1. **Search box:** shown with "Label", "Helper Text", "Unit" and a permanent clear button. Assumed
   placeholders: only the box is used, and clear appears when there is text, as Search documents.
2. **Chip icon:** every chip shows a box icon. Assumed an example, so it is set per option.
3. **Overflow:** chips are clipped, followed by loose "Option" text. Assumed: one scrolling line,
   no "+2" count.
4. **Variant names** (Filled, Filled Open) do not match what several variants show.
5. **Not designed:** error, disabled field, Large, no matches, disabled chip.

## Gap analysis

Row spacing differs from Figma by request: `--spacing-50` between rows (Figma: none) and
`--spacing-100` under the search box.

| Requirement                                | Status  | Note                                |
| ------------------------------------------ | ------- | ----------------------------------- |
| Field, search icon, chips, unit, chevron   | Done    | Compared with the Figma screenshot  |
| Flat and tree lists, indent, disclosure    | Done    |                                     |
| Checkbox default, checked, mixed, disabled | Done    |                                     |
| Row and checkbox hover                     | Done    | Highlight rendered; mouse hover not |
| Open: teal border, chevron up              | Done    |                                     |
| Keyboard, search, outside click            | Done    | Covered by tests                    |
| Search box as drawn                        | Differs | Open question 1                     |
| Native required validation                 | Missing | Announced only                      |
| Form reset restores the default            | Missing |                                     |
| List near the window bottom                | Missing | Always opens downward               |
