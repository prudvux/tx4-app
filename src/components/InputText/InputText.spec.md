# InputText

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=275-7788 (read 2026-12-17)

Read from the local export `OneX-Design-System.fig` (saved 2026-12-17 16:37), because the Figma
connector was at its call limit. No screenshot of the Figma page was available.

Covers the "Input text" and "Input text sharp" component sets. "Input Text / Unit input" and the
"Unit With dropdown" type are built separately.

## Purpose and usage

A field for entering text, with a single-line and a multi-line form. Usage rules: not specified.

## Anatomy

1. Label row (optional): label, required asterisk (optional)
2. Field: left icon (optional), text, unit suffix (optional), right icon (optional)
3. One line below (optional): helper text, or error or success message with a 16px icon

## Variants

| Property | Values                                                           | Default |
| -------- | ---------------------------------------------------------------- | ------- |
| State    | Default, Hover, Selected, Filled, Disable, Error, Success        | Default |
| Type     | Normal, Large, Textarea (Unit With dropdown is built separately) | Normal  |
| Corner   | Default, Sharp                                                   | Default |

## Sizes

| Size     | Height    | Padding (incl. border) | Gap             | Radius (default / sharp) | Text style            | Icon size |
| -------- | --------- | ---------------------- | --------------- | ------------------------ | --------------------- | --------- |
| Normal   | 42px      | 9px                    | `--spacing-100` | `--radius-medium` / 0    | text 16px, label 14px | 24px      |
| Large    | 50px      | 13px 9px               | `--spacing-100` | `--radius-medium` / 0    | text 16px, label 18px | 24px      |
| Textarea | 120px min | 13px 9px               | `--spacing-100` | `--radius-medium` / 0    | text 16px, label 18px | 24px      |

Unit and helper text 14px. Rows are `--spacing-50` apart. Shadow `0 1px 2px #1212170d` (no token).

## Colours by variant and state

| Variant | State    | Background                       | Text                                                  | Border                           | Icon              |
| ------- | -------- | -------------------------------- | ----------------------------------------------------- | -------------------------------- | ----------------- |
| All     | Default  | `--colour-neutral-50`            | placeholder `--text-default-placeholder`              | `--border-light`                 | `--icon-default`  |
| All     | Hover    | `--input-fields-surface-hovered` | same                                                  | `--border-light`                 | `--icon-default`  |
| All     | Selected | `--colour-neutral-50`            | same                                                  | `--input-fields-border-pressed`  | `--icon-default`  |
| All     | Filled   | `--colour-neutral-50`            | value `--text-default-body`                           | `--border-light`                 | `--icon-default`  |
| All     | Disable  | `--colour-neutral-100`           | all `--text-disabled`                                 | `--input-fields-border-disabled` | `--icon-disabled` |
| All     | Error    | `--colour-neutral-50`            | text, unit, message `--text-danger`                   | `--border-danger`                | `--text-danger`   |
| All     | Success  | `--colour-neutral-50`            | value `--text-default-body`, message `--text-success` | `--border-success`               | `--text-success`  |

Label `--input-fields-text-label`, unit `--input-fields-text-placeholder`, helper text
`--colour-neutral-500`, asterisk `--icon-danger`.

## Behaviour and accessibility

- `<input>` or `<textarea>` with a `<label>`. Without a visible label, `aria-label` or
  `aria-labelledby` is required.
- The unit and the line below describe the field (`aria-describedby`). Errors set `aria-invalid`.
- Selected is keyboard and mouse focus. Read-only: not specified.
- Long values truncate; long labels wrap.
- Textarea can show the characters remaining ("250 characters remaining").

## Component API

| Prop         | Type                   | Default     | Description                       |
| ------------ | ---------------------- | ----------- | --------------------------------- |
| `size`       | `'normal' \| 'large'`  | `'normal'`  | `InputText` only; Figma's Type    |
| `corner`     | `'default' \| 'sharp'` | `'default'` |                                   |
| `label`      | `ReactNode`            |             |                                   |
| `suffix`     | `ReactNode`            |             | Unit text                         |
| `leftIcon`   | `ReactNode`            |             |                                   |
| `rightIcon`  | `ReactNode`            |             | Can be a button                   |
| `helperText` | `ReactNode`            |             |                                   |
| `error`      | `boolean \| string`    | `false`     | A string is shown as the message  |
| `success`    | `boolean \| string`    | `false`     | Ignored while there is an error   |
| `showCount`  | `boolean`              | `false`     | `Textarea` only, with `maxLength` |

Figma's Type=Textarea is a separate `Textarea` component, since it is a different element with
different props. Other native props and `ref` pass to the input; `className` goes on the outer
element.

## Open questions

1. **Helper text contrast:** `#858a8f` on white is about 3.5:1, below the 4.5:1 needed for 14px
   text. The design value is followed.
2. **Error border** is `#dc2626` in Figma, but `--border-danger` is `#d21c1c`. The token is used.
3. **Success message:** the design draws the icon on its own line under a hidden text. Assumed:
   icon and text on one line, like the error message.
4. **Textarea icons:** the variants show a search icon on both sides, which looks like a
   placeholder. Assumed: icons are optional.
5. **Read-only** has no design.

## Gap analysis

| Requirement                                              | Status  | Note                                              |
| -------------------------------------------------------- | ------- | ------------------------------------------------- |
| Anatomy: label, asterisk, icons, unit, helper or message | Done    |                                                   |
| Types Normal, Large, Textarea                            | Done    | Textarea is its own component                     |
| Corner Default and Sharp                                 | Done    |                                                   |
| States Default, Filled, Disable, Error, Success          | Done    | Checked in a headless Edge render                 |
| States Hover and Selected                                | Done    | From the CSS; not rendered                        |
| Read-only                                                | Partial | Native behaviour; the design gives no look        |
| Helper text contrast                                     | Partial | Follows the design; below 4.5:1 (open question 1) |
| Error border colour                                      | Differs | Token `#d21c1c`, Figma `#dc2626`                  |
| Accessible name, description, invalid state              | Done    | Name required by the types                        |
| Characters remaining                                     | Done    | Not announced while typing; read with the field   |
| Unit With dropdown type                                  | Missing | Built with the Unit input                         |
