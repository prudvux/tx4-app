# Select

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=275-7973 (read 2026-12-17)

Read from the local export `OneX-Design-System.fig` (saved 2026-12-17 16:37), because the Figma
connector was at its call limit. No screenshot of the Figma page was available.

## Purpose and usage

Choosing one value from a list. Choosing several is the Multi-select page; the list item set's
checkbox and tree rows are built with that.

## Anatomy

1. Field: InputText with label, asterisk, value or placeholder, unit (optional), chevron
2. List panel (when open): search box (optional), option rows
3. Helper text or message (optional), as in InputText

## Variants

| Property | Values                     | Default |
| -------- | -------------------------- | ------- |
| State    | Close, Hover, Filled, Open | Close   |

## Sizes

| Part       | Size                                                                          |
| ---------- | ----------------------------------------------------------------------------- |
| Field      | as InputText (42px; Large follows InputText, not designed for Select)         |
| Chevron    | 24px                                                                          |
| List panel | field width, 12px padding, `--radius-medium`, 10px below the field (no token) |
| Option row | 38px high, 8px/6px padding, `--radius-medium`, 16px text                      |

## Colours by variant and state

| Part       | State    | Background                       | Text                      | Border           |
| ---------- | -------- | -------------------------------- | ------------------------- | ---------------- |
| Field      | all      | as InputText                     | as InputText              | as InputText     |
| List panel |          | `--actions-surface-default`      |                           | `--border-light` |
| Option     | default  |                                  | `--actions-text-heading`  |                  |
| Option     | hover    | `--input-fields-surface-hovered` | `--actions-text-heading`  |                  |
| Option     | selected | `--input-fields-surface-pressed` | `--actions-text-heading`  |                  |
| Option     | disabled |                                  | `--actions-text-disabled` |                  |

## Behaviour and accessibility

- The field is a `combobox` button that opens a `listbox`.
- Arrows, Home and End move; Enter or Space chooses; Escape closes; Tab closes without choosing.
  Without a search box, typing a letter jumps to the next option starting with it.
- With `filterable`, focus moves to the search box, which filters by label. Escape first clears
  it, then closes.
- Focus or a click elsewhere closes the list. Long lists scroll after five rows.

## Component API

| Prop            | Type                            | Default        | Description                 |
| --------------- | ------------------------------- | -------------- | --------------------------- |
| `options`       | `{ value, label, disabled? }[]` |                | Required                    |
| `value`         | `string`                        |                | Controlled; `''` is empty   |
| `defaultValue`  | `string`                        | `''`           |                             |
| `onValueChange` | `(value) => void`               |                |                             |
| `placeholder`   | `string`                        | `'Select'`     |                             |
| `filterable`    | `boolean`                       | `false`        | Search box in the list      |
| `emptyText`     | `string`                        | `'No options'` | Nothing matches             |
| `name`          | `string`                        |                | Sends the value with a form |

`label`, `size`, `corner`, `suffix`, `leftIcon`, `helperText`, `error`, `success`, `required` and
`disabled` work as in InputText. Other `<button>` props and `ref` go to the field.

## Open questions

1. **Chevron:** the variants assign a chevron to the right icon but may leave that slot switched
   off. It is shown.
2. **Search box:** the panel contains a Search with "Label" and "Helper Text" showing. Assumed:
   placeholder content, so only the box is used, with a search icon, and it is optional.
3. **Hover and Open** look the same as Close on the field. InputText's hover and focus are used.
4. **Not designed:** disabled options (tree row's disabled colour assumed), no matches, keyboard
   highlight (hover colour used), Large.
5. `required` is announced but the browser does not block form submission.
6. **First row in the Open list** has a checkbox override in the file. Assumed: single select
   has no checkboxes.
7. **Message under the field:** the open list sits 10px below the field and partly covers any
   helper or error text. The design's Open state has no message.

## Gap analysis

Row spacing differs from Figma by request: `--spacing-50` between rows (Figma: none) and
`--spacing-100` under the search box.

| Requirement                              | Status  | Note                                       |
| ---------------------------------------- | ------- | ------------------------------------------ |
| Field, placeholder, value, unit, chevron | Done    | Checked in a headless Edge render          |
| Close, Filled, Open                      | Done    |                                            |
| Hover                                    | Done    | From InputText's CSS; not rendered         |
| List panel, search box, option rows      | Done    |                                            |
| Option hover and selected colours        | Done    | Selected rendered; hover from the CSS      |
| Disabled, error, long values, Large      | Done    |                                            |
| Keyboard, outside click, scrolling       | Done    | Covered by tests; scrolling rendered       |
| Native required validation               | Missing | Announced only (open question 5)           |
| List near the window bottom              | Missing | Always opens downward; design says nothing |
| Checkbox and tree rows                   | Missing | To be built with Multi-select              |
