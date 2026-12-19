# Search

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=343-5883 (read 2026-12-17)

Read from: the Figma connector (page screenshot; Enabled/Normal and Filled/Normal design context)
until it hit its call limit, then the local export `OneX-Design-System.fig` (saved 2026-12-17
16:37) for every variant, the nested Input text component and the icons.

## Purpose and usage

A field for entering a search query. No-results messaging belongs to the results surface, not to
this input. Character limits are set by the product using it.

## Anatomy

1. Label row (optional): label, required asterisk (optional)
2. Field: leading icon (optional), input, unit suffix (optional), spinner (loading) or clear button
3. Error message (optional): exclamation icon and text

## Variants

| Property | Values                                                                                      | Default |
| -------- | ------------------------------------------------------------------------------------------- | ------- |
| Size     | Normal, Large                                                                               | Normal  |
| State    | Enabled, Hover, Focus, Filled, Disabled, Loading (+ Error and Read-only in the description) | Enabled |

## Sizes

| Size   | Height | Padding (incl. border) | Gap             | Radius            | Text style                        | Icon size |
| ------ | ------ | ---------------------- | --------------- | ----------------- | --------------------------------- | --------- |
| Normal | 42px   | 9px                    | `--spacing-100` | `--radius-medium` | input 16px, label 14px, unit 14px | 24px      |
| Large  | 50px   | 13px 9px               | `--spacing-100` | `--radius-medium` | input 16px, label 18px, unit 14px | 24px      |

Label row to field: `--spacing-50`. Label to asterisk: `--spacing-25` (Normal), `--spacing-50`
(Large). Asterisk 8px. Error icon 16px, gap `--spacing-50`, text 14px. Shadow `0 1px 2px #1212170d`
(Figma style `inputtext/shadow`, no token).

## Colours by variant and state

| Variant | State     | Background                       | Text                                     | Border                           | Icon              |
| ------- | --------- | -------------------------------- | ---------------------------------------- | -------------------------------- | ----------------- |
| Both    | Enabled   | `--colour-neutral-50`            | placeholder `--text-default-placeholder` | `--border-light`                 | `--icon-default`  |
| Both    | Hover     | `--input-fields-surface-hovered` | same                                     | `--border-light`                 | `--icon-default`  |
| Both    | Focus     | `--colour-neutral-50`            | same                                     | `--input-fields-border-pressed`  | `--icon-default`  |
| Both    | Filled    | `--colour-neutral-50`            | value `--text-default-body`              | `--border-light`                 | `--icon-default`  |
| Both    | Disabled  | `--colour-neutral-100`           | all text `--text-disabled`               | `--input-fields-border-disabled` | `--icon-disabled` |
| Both    | Error     | `--colour-neutral-50`            | value, unit, message `--text-danger`     | `--border-danger`                | `--text-danger`   |
| Both    | Read-only | not specified                    | not specified                            | not specified                    | not specified     |

Label `--input-fields-text-label`, unit `--input-fields-text-placeholder`, asterisk `--icon-danger`.

## Behaviour and accessibility

- Enter runs the search. Escape clears an editable value. Tab follows normal order.
- The clear button shows only when an editable value exists (Filled, Error). Hidden when empty,
  disabled, loading or read-only.
- Loading: placeholder "Searching...".
- The field needs an accessible name and the clear button an accessible label.
- Long values truncate without hiding the clear button.
- Element: `<input type="search">` (role `searchbox`).

## Component API

| Prop                 | Type                  | Default          | Description                                                       |
| -------------------- | --------------------- | ---------------- | ----------------------------------------------------------------- |
| `size`               | `'normal' \| 'large'` | `'normal'`       |                                                                   |
| `label`              | `ReactNode`           |                  | Visible label. Without it, pass `aria-label` or `aria-labelledby` |
| `suffix`             | `ReactNode`           |                  | Unit text after the input                                         |
| `leadingIcon`        | `ReactNode`           |                  | Decorative icon before the input                                  |
| `loading`            | `boolean`             | `false`          | Spinner, "Searching..." placeholder, no clear button              |
| `error`              | `boolean \| string`   | `false`          | Error styling; a string is shown as the message                   |
| `onSearch`           | `(value) => void`     |                  | Enter pressed                                                     |
| `onClear`            | `() => void`          |                  | Value cleared by button or Escape                                 |
| `clearLabel`         | `string`              | `'Clear search'` |                                                                   |
| `loadingPlaceholder` | `string`              | `'Searching...'` | Also announced to screen readers                                  |

Other `<input>` props (`value`, `defaultValue`, `onChange`, `required`, `disabled`, `readOnly`,
`ref`, ...) pass to the input. `className` goes on the outer element.

## Open questions

For the designer:

1. **Search variants do not show their states.** All 12 are instances of Input text
   `State=Default`, so Hover, Focus and Disabled look like Enabled. Assumed: the matching Input text
   states.
2. **Large looks like Normal.** The Search Large variants are 240x65, the same as Normal. Assumed:
   Input text `Type=Large`.
3. **Clear button and spinner are hidden in the variants.** The `times` and `CircleNotch` icons are
   assigned to the right icon slot, but the slot is switched off. Assumed: show them, as the
   description requires the clear action.
4. **Error and Read-only** are in the description but have no Search variant. Error follows Input
   text `State=Error`; Read-only looks like Enabled without a clear button.
5. **Colour drift:** the error border is `#dc2626` in Figma; `--border-danger` is `#d21c1c`. The
   token is used.
6. **Background** is bound to the primitive `Colour/Neutral/50`, not to
   `--input-fields-surface-default` (white). The design value is followed.
7. No leading search icon is shown; `leadingIcon` is offered but empty by default.

## Gap analysis

| Requirement                                                                  | Status  | Note                                       |
| ---------------------------------------------------------------------------- | ------- | ------------------------------------------ |
| Anatomy: label, asterisk, leading icon, input, unit, clear or spinner, error | Done    |                                            |
| Sizes Normal and Large                                                       | Done    | Large follows Input text (open question 2) |
| Enabled, Focus, Filled, Disabled, Loading, Error colours                     | Done    | Checked in a headless Edge render          |
| Hover colours                                                                | Done    | From the CSS; hover could not be rendered  |
| Read-only                                                                    | Partial | Behaviour done; the design gives no look   |
| Error border colour                                                          | Differs | Token `#d21c1c`, Figma `#dc2626`           |
| Enter searches, Escape clears, Tab order                                     | Done    |                                            |
| Clear button only for an editable value                                      | Done    |                                            |
| Loading text                                                                 | Done    | Also announced through a status region     |
| Accessible name and clear button label                                       | Done    | Name required by the types                 |
| Long values truncate, clear button stays                                     | Done    | Checked in the render                      |
| Spinner respects reduced motion                                              | Done    | Not in the design; added                   |

## Update: built on InputText

Search now composes `InputText`, which supplies the label, box, states and messages. It gains
`corner`, `helperText` and `success`, `leadingIcon` is now `leftIcon`, and the placeholder turns
red in the error state, as in Input text.
