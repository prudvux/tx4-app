# RadioButton

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=274-5653 (read 2026-12-17)

## Purpose and usage

Choosing one of a few visible options. Usage rules are not specified.

## Anatomy

Circle with a dot when selected, then the label (optional).

## Variants

| Property | Values                                                                       | Default          |
| -------- | ---------------------------------------------------------------------------- | ---------------- |
| Size     | Small, Medium, Large                                                         | Medium (assumed) |
| Type     | Default, Hover, Focus, Selected, Selected Focus, Disabled, Selected Disabled | Default          |

## Sizes

| Size   | Circle | Dot (Selected / Selected Focus) | Gap | Text style                 |
| ------ | ------ | ------------------------------- | --- | -------------------------- |
| Small  | 14     | 4 / 7                           | 8   | `--font-size-label-small`  |
| Medium | 17.5   | 6 / 10.5                        | 8   | `--font-size-label-medium` |
| Large  | 21     | 10 / 14                         | 8   | `--font-size-label-large`  |

## Colours by variant and state

| Type              | Circle fill                  | Border                      | Text                      |
| ----------------- | ---------------------------- | --------------------------- | ------------------------- |
| Default           | `--surface-workspace`        | `--actions-border-default`  | `--actions-text-heading`  |
| Hover, Focus      | `--surface-workspace`        | `--actions-border-hover`    | `--actions-text-heading`  |
| Selected          | `--actions-border-pressed`   | `--actions-border-pressed`  | `--actions-text-heading`  |
| Disabled          | `--actions-surface-disabled` | `--actions-border-disabled` | `--actions-text-disabled` |
| Selected Disabled | `--actions-border-disabled`  | `--actions-border-disabled` | `--actions-text-disabled` |

The dot is `--surface-workspace`. Focus adds a 1px `--actions-border-focus` ring with a 2px gap.
Figma's "Radio Button" variables are not in `global.css`, so matching action tokens are used.

## Behaviour and accessibility

- A native radio. The label is part of it; arrows move within a group sharing a `name`.
- Name a group with `<fieldset>` and `<legend>`.
- Needs a `label` or an ARIA name. Target at least 24px high.

## Component API

| Prop    | Type                             | Default    | Description            |
| ------- | -------------------------------- | ---------- | ---------------------- |
| `label` | `ReactNode`                      |            | Shown after the circle |
| `size`  | `'small' \| 'medium' \| 'large'` | `'medium'` |                        |

Every other `<input>` prop passes through. `className` goes on the wrapping label.

## Open questions

1. **Dot size:** it grows on Selected Focus, as drawn. Confirm that this is intended.
2. **Default border** `#c8ccd0` on white is 1.6:1, below the 3:1 expected for a control.
3. **Label case:** Figma sets "capitalize". The label is shown as written.
4. **Hover when selected**, error and required are not designed.
5. **Group:** no group layout, legend or spacing is designed.

## Gap analysis

| Requirement                                    | Status  | Note                                                    |
| ---------------------------------------------- | ------- | ------------------------------------------------------- |
| Sizes: circle, gap, text style                 | Done    |                                                         |
| Dot size                                       | Differs | Selected sizes used for Selected Focus too (question 1) |
| Default, Selected, Disabled, Selected Disabled | Done    | Compared in headless Edge                               |
| Hover, Focus, Selected Focus                   | Done    | Compared with the pseudo-classes forced                 |
| Label optional, accessible name required       | Done    | Enforced by the types                                   |
| One choice per `name`, disabled                | Done    | Tested                                                  |
| Keyboard arrows                                | Done    | Native radio behaviour; not tried by hand               |
| Target at least 24px high                      | Done    |                                                         |
| Forced colours                                 | Partial | Styled, not checked in a high-contrast browser          |
| Label case "capitalize"                        | Differs | Shown as written (question 3)                           |
| Group layout                                   | Missing | Not designed (question 5)                               |
