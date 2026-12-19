# Checkbox

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-5491 (read 2026-12-17)

## Purpose and usage

Turning independent options on or off. Usage rules are not specified.

## Anatomy

Box ("Checkbox-box"), then the label and subtext (both optional; subtext needs a label).
The box alone is the checkbox without a label.

## Variants

| Property    | Values                                                                     | Default |
| ----------- | -------------------------------------------------------------------------- | ------- |
| Type (size) | Regular, Large                                                             | Regular |
| State       | Default, Hover, Focus, Selected, Intermediate, Disabled, Selected Disabled | Default |

## Sizes

| Size    | Cell | Box | Gap | Text gap | Radius           | Label                      | Subtext                    | Icon |
| ------- | ---- | --- | --- | -------- | ---------------- | -------------------------- | -------------------------- | ---- |
| Regular | 22   | 18  | 8   | 2        | `--radius-small` | `--font-size-label-medium` | `--font-size-label-small`  | 16   |
| Large   | 26   | 22  | 8   | 4        | `--radius-small` | `--font-size-label-large`  | `--font-size-label-medium` | 16   |

## Colours by variant and state

| State                  | Box fill                     | Border                      | Icon                     | Label / subtext                                     |
| ---------------------- | ---------------------------- | --------------------------- | ------------------------ | --------------------------------------------------- |
| Default                | `--actions-surface-default`  | `--actions-border-default`  |                          | `--actions-text-heading` / `--actions-text-subtext` |
| Hover, Focus           | `--actions-surface-default`  | `--actions-border-hover`    |                          | same                                                |
| Selected, Intermediate | `--actions-surface-selected` | `--actions-border-focus`    | `--actions-icon-default` | same                                                |
| Disabled               | `--actions-surface-disabled` | `--actions-border-disabled` |                          | `--actions-text-disabled`                           |
| Selected Disabled      | `--actions-surface-disabled` | `--actions-border-disabled` | `--actions-text-heading` | as Default                                          |

Focus adds a 1px `--actions-border-focus` ring with a 2px gap.

## Behaviour and accessibility

- A native checkbox; Space toggles it. Label and subtext are clickable.
- The label is the name; the subtext is the description.
- Intermediate is reported as "mixed". A click clears it until the next render with
  `indeterminate`.
- Needs a `label` or an ARIA name. Target at least 24px. Long text wraps.

## Component API

| Prop            | Type                   | Default     | Description            |
| --------------- | ---------------------- | ----------- | ---------------------- |
| `label`         | `ReactNode`            |             |                        |
| `subtext`       | `ReactNode`            |             | Second line            |
| `size`          | `'regular' \| 'large'` | `'regular'` | Figma's "Type"         |
| `indeterminate` | `boolean`              | `false`     | Figma's "Intermediate" |

Every other `<input>` prop passes through. `className` goes on the wrapping label.

## Open questions

1. **Selected Disabled text** is drawn dark, unlike Disabled (and unlike Radio button). Built as drawn.
2. **Default border** `#c8ccd0` on white is 1.6:1, below the 3:1 expected for a control.
3. **Large Disabled** has a 2px text gap; the other large states have 4px. 4px is used.
4. **Not designed:** disabled Intermediate (drawn like Selected Disabled), hover on a selected box,
   error, required, and group layout.

## Gap analysis

| Requirement                                                  | Status  | Note                                           |
| ------------------------------------------------------------ | ------- | ---------------------------------------------- |
| Regular and Large: box, gaps, text styles, icon              | Done    |                                                |
| Default, Selected, Intermediate, Disabled, Selected Disabled | Done    | Compared in headless Edge                      |
| Hover, Focus                                                 | Done    | Compared with the pseudo-classes forced        |
| Box without a label                                          | Done    | Needs an ARIA name, enforced by the types      |
| Name from label, description from subtext                    | Done    | Tested                                         |
| Space toggles                                                | Done    | Native behaviour; not tried by hand            |
| Target at least 24px                                         | Done    |                                                |
| Forced colours                                               | Partial | Styled, not checked in a high-contrast browser |
| Large Disabled text gap of 2px                               | Differs | 4px (question 3)                               |
| Group layout, error, required                                | Missing | Not designed (question 4)                      |
