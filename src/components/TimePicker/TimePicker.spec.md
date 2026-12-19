# TimePicker

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2004-25716> (read 2026-12-17)

## Purpose and usage

The panel for choosing a time. It holds no input field; Time Range supplies that.

## Anatomy

Scroll: title, three wheels (heading, up, five values, down), Cancel and Confirm. Dropdown: a list
of times, each with a checkbox.

## Variants

| Property | Values           | Default |
| -------- | ---------------- | ------- |
| Mode     | Scroll, Dropdown | Scroll  |

## Sizes

| Part     | Size                                                                |
| -------- | ------------------------------------------------------------------- |
| Scroll   | 731 x 387; padding 12 16, gap 4, radius `--radius-medium`           |
| Title    | `--font-size-label-large`                                           |
| Wheels   | 36 wide, gap 48; heading 14, gap 16; arrows 34, gap 8               |
| Values   | heights 27, 29, 32, 29, 27; type 14, 16, 18, 16, 14; gap 2          |
| Dropdown | 709 x 196; padding 4, square corners                                |
| Rows     | 36, gap 2, padding 8, radius `--radius-small`; checkbox 17.5, gap 7 |

## Colours by variant and state

| Part               | Colour                                                          |
| ------------------ | --------------------------------------------------------------- |
| Panel              | `--input-fields-surface-default`, border `--border-light`       |
| Text               | `--input-fields-text-default`                                   |
| Chosen wheel value | `--input-fields-surface-hovered`, `--colour-neutral-800`        |
| Chosen row         | `--colour-teal-100`, `--colour-neutral-900`                     |
| Hovered row        | `--input-fields-surface-hovered`                                |
| Checkbox           | `#cbd5e1`; hover `#94a3b8`; chosen `--actions-surface-selected` |

## Behaviour and accessibility

Scroll: the choice is kept aside until Confirm; Cancel and Escape restore `value`. With no value
the wheels start at the present time. Each wheel is a `listbox` with one tab stop: arrows move
one, Page Up and Down jump, Home and End go to the ends, Enter confirms. Values wrap round. The
mouse wheel and a click on a value work too. Up shows the value above, which is the lower one.
Dropdown: picking a row is final. Arrows, Home and End move between rows.

## Component API

| Prop                          | Type                      | Default          |
| ----------------------------- | ------------------------- | ---------------- |
| `mode`                        | `'scroll' \| 'dropdown'`  | `scroll`         |
| `value`, `defaultValue`       | `"HH:mm"` or `"HH:mm:ss"` |                  |
| `onConfirm`                   | `(value: "HH:mm:ss")`     |                  |
| `onCancel`                    | `()`                      |                  |
| `options`                     | `string[]` (dropdown)     | every 15 minutes |
| `cancelLabel`, `confirmLabel` | `string`                  | Cancel, Confirm  |

## Open questions

1. Scroll shows a 24-hour clock, the dropdown AM and PM. Both built as drawn.
2. Each dropdown row has a "Label" before the time, which looks like placeholder text. Left out.
3. A checkbox suggests several choices. One time is chosen, as for Time Preset.
4. The widths, 731 and 709, look like stretched frames. Built as drawn; override with `className`.
5. Cancel and Confirm have chevrons, left out as in the Date picker.
6. Focus is not designed. Touch dragging of the wheels is not designed or built.

## Gap analysis

| Requirement             | Status  | Note                                                |
| ----------------------- | ------- | --------------------------------------------------- |
| Scroll layout           | Done    | 388px high against 387 in Figma                     |
| Dropdown layout         | Done    | 197px high against 196; the browser's own scrollbar |
| Cancel and Confirm      | Differs | No chevrons, see question 5                         |
| Row labels              | Differs | No "Label" text, see question 2                     |
| Text vertically centred | Done    | Wheels and rows checked on an enlarged render       |
| Hover, focus            | Done    | Viewed as forced states                             |
| Narrow width            | Done    | Footer buttons stacked at 320px; fixed in review    |
| Keyboard, mouse wheel   | Done    | Covered by tests; not tried by hand                 |
| Touch dragging          | Missing | Arrows and tapping a value work                     |
| Screen reader, browsers | Missing | Not tested                                          |
