# UnitInput

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=275-7788 (read 2026-12-17)

Read from the local export `OneX-Design-System.fig` (saved 2026-12-17 16:37), because the Figma
connector was at its call limit. No screenshot of the Figma page was available.

Covers the "Input Text / Unit input" component set and Input text's "Unit With dropdown" type.

## Purpose and usage

A numeric input with a built-in unit picker. Choosing a unit changes the unit, not the number:
converting is up to the product. The menu opens outside the field, so parents must not clip it.

## Anatomy

1. Label row (optional), as in InputText
2. Field: value, 1px vertical divider, unit, chevron
3. Unit menu (when open), right-aligned below the field
4. Helper text or message (optional), as in InputText

## Variants

| Property | Values                                                    | Default       |
| -------- | --------------------------------------------------------- | ------------- |
| Unit     | N, kN, lbf, longer units such as mm/min                   | not specified |
| Menu     | Closed, Open                                              | Closed        |
| State    | Default, Hover, Selected, Filled, Disable, Error, Success | Default       |

## Sizes

| Part          | Size                                                                        |
| ------------- | --------------------------------------------------------------------------- |
| Field         | 42px high; at least 128px wide; value area at least 75px                    |
| Unit selector | 64px with a one-letter unit: divider, 11px, unit, 23px, chevron (no tokens) |
| Divider       | 1 x 22px                                                                    |
| Chevron       | 8 x 4px, 1.4px stroke                                                       |
| Menu          | at least 80px wide, 4px padding, `--radius-medium`, 4px below the field     |
| Menu item     | 34px high, 3px radius (no token), 14px text, 10px left padding              |

Large is not designed; it follows InputText.

## Colours by variant and state

| Part          | State    | Background            | Text                     | Border           |
| ------------- | -------- | --------------------- | ------------------------ | ---------------- |
| Field         | all      | as InputText          | as InputText             | as InputText     |
| Unit, chevron | enabled  |                       | `--actions-text-heading` |                  |
| Unit, chevron | disabled |                       | `--text-disabled`        |                  |
| Unit, chevron | error    |                       | `--text-danger`          |                  |
| Divider       | all      | `--border-light`      |                          |                  |
| Menu          |          | `--colour-neutral-50` | `--actions-text-heading` | `--border-light` |
| Menu item     | selected | `--border-light`      |                          |                  |
| Menu item     | hover    | not specified         |                          |                  |

## Behaviour and accessibility

- The unit button is named "Unit: kN" and opens a listbox. The value field is described by the
  unit.
- Menu keys: arrows, Home, End move; Enter or Space selects; Escape closes. Focus leaving the
  menu closes it.
- Disabled and read-only also disable the unit picker.
- The value is a text input with a decimal keypad.

## Component API

| Prop           | Type                | Default    | Description               |
| -------------- | ------------------- | ---------- | ------------------------- |
| `units`        | `readonly string[]` |            | Choices, required         |
| `unit`         | `string`            |            | Selected unit, controlled |
| `defaultUnit`  | `string`            | first unit |                           |
| `onUnitChange` | `(unit) => void`    |            |                           |
| `unitLabel`    | `string`            | `'Unit'`   | Names the picker          |

Other InputText props pass through, except `suffix`, `rightIcon` and `type`.

## Open questions

1. **Unit colour:** `#3d4043` in the Unit input, `#666b70` in its long-unit variant and in Unit
   With dropdown. `#3d4043` is used.
2. **Error colour:** Unit With dropdown uses `#b91c1c` for the border; InputText uses the danger
   border. InputText's is followed, so fields match.
3. **Menu item hover** and keyboard focus are not designed. Assumed: a light grey background.
4. **Read-only** is not designed. Assumed: the unit cannot be changed.

## Gap analysis

| Requirement                            | Status  | Note                                                   |
| -------------------------------------- | ------- | ------------------------------------------------------ |
| Field, divider, unit, chevron          | Done    | Checked in a headless Edge render                      |
| Menu closed and open, selected item    | Done    |                                                        |
| Longer units, value area at least 75px | Done    |                                                        |
| At least 128px wide                    | Done    |                                                        |
| Disabled, error                        | Done    |                                                        |
| Hover, success                         | Done    | From the CSS; not rendered                             |
| Keyboard and focus handling            | Done    | Covered by tests                                       |
| Menu near a window edge                | Missing | Always opens below, right-aligned; design says nothing |
| Unit sent with a form                  | Missing | Use `onUnitChange`                                     |
