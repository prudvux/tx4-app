# TimePreset

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2004-23944> (read 2026-12-17)

## Purpose and usage

A field for choosing one preset duration from a list. For exact dates and times use Time Range.

## Anatomy

Label, field (value or placeholder, clock, clear), helper or error text, list of presets each
with a checkbox mark.

## Variants

| Property | Values                                         | Default |
| -------- | ---------------------------------------------- | ------- |
| State    | Default, Hover, Focus, Error, Disabled, Filled | Default |

Hover and Focus are CSS states; Error and Disabled are props; Filled is having a value.

## Sizes

| Part  | Height | Padding | Gap | Radius            | Text                           |
| ----- | ------ | ------- | --- | ----------------- | ------------------------------ |
| Label |        |         | 4   |                   | `--font-size-label-medium`, 20 |
| Field | 40     | 10      | 10  | `--radius-medium` | 16; clock 24, clear 14         |
| List  |        | 4       | 2   | `--radius-medium` | 4 below the field              |
| Row   | 36     | 8       | 7   | `--radius-small`  | 16 on 20; checkbox 17.5        |

## Colours by variant and state

| State    | Field background                 | Border                            | Text                  |
| -------- | -------------------------------- | --------------------------------- | --------------------- |
| Default  | white                            | `--input-fields-border-default`   | placeholder           |
| Hover    | `--input-fields-surface-hovered` | `--input-fields-border-hovered`   |                       |
| Focus    | white                            | `--input-fields-border-pressed` 2 |                       |
| Error    | white                            | `--border-danger`                 | label `--text-danger` |
| Disabled | `--colour-neutral-100`           | `--input-fields-border-disabled`  | `--text-disabled`     |

Rows: hovered `--input-fields-surface-hovered`, chosen `--input-fields-surface-pressed`.

## Behaviour and accessibility

That of Select: a `combobox` button and a `listbox`, arrows, Home, End, Enter, Escape and typing
a first letter. One preset can be chosen; choosing closes the list. The checkbox is decoration;
`aria-selected` carries the choice. The clear button shows only when there is a value, and
focus returns to the field after it.

## Component API

As Select without `size`, `filterable`, `leftIcon`, `suffix`, `corner` and `success`, plus:

| Prop          | Type     | Default              | Description          |
| ------------- | -------- | -------------------- | -------------------- |
| `placeholder` | `string` | `Select time preset` | Shown when empty     |
| `clearLabel`  | `string` | `Clear time preset`  | Name of clear button |

## Open questions

1. Rows show checkboxes although one preset is chosen (decided with the user).
2. Rows also show a second "Label" before "Option". Treated as a leftover of the checkbox part.
3. The frames show helper and error together. The error replaces the helper, as in other fields.
4. The clear button is drawn even when the field is empty. Shown only with a value.
5. Label, field height and padding differ from the other fields (14px, 42, 8). Built as drawn.
6. An example in Figma shows a chevron instead of the clock. The component set (clock) is used.

## Gap analysis

| Requirement                                      | Status  | Note                                                      |
| ------------------------------------------------ | ------- | --------------------------------------------------------- |
| Field, label, clock and clear: size and position | Done    | Compared in headless Edge                                 |
| List, rows, checkbox mark                        | Done    |                                                           |
| Default, Filled, Error, Disabled                 | Done    |                                                           |
| Hover, Focus                                     | Done    | Styles written; not checked visually                      |
| Keyboard, clear, names                           | Done    | Tested; not tried by hand or with a screen reader         |
| Ring on the highlighted chosen row               | Differs | Not in Figma; kept from Select so keyboard position shows |
| Forced colours                                   | Partial | Not checked in a high-contrast browser                    |
