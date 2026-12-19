# LiveValue (Live Value Display)

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=346-7313 (read 2026-12-18)

Atomic card `LiveValue` and the row `LiveValueRow` that holds several. The page also holds an "OLD" main component and old screen samples; the newer "New" screen (cards separated by 16px, no dividers) was followed.

## Purpose and usage

Shows continuously updating measurements (force, crosshead position, displacement) from the active machine, so a person can confirm at a glance that the test behaves as expected, without opening a chart or leaving the screen. Not for historical or completed results (use a Table), not for input.

## Anatomy

Card container, label (name), value (number), unit. All four are required. Alert look (warning, danger) is optional. A non-colour alert cue and a stale/disconnected state are recommended in the docs but not designed.

## Variants

| Property | Values                   | Default |
| -------- | ------------------------ | ------- |
| status   | default, warning, danger | default |

## Sizes

| Part  | Height | Padding | Gap       | Radius                  | Text style                           |
| ----- | ------ | ------- | --------- | ----------------------- | ------------------------------------ |
| Card  | 93     | 8 / 16  | 0         | `--radius-xxlarge` (16) | -                                    |
| Label | -      | -       | -         | -                       | Label large 18, regular, capitalised |
| Value | -      | -       | 8 to unit | -                       | Display medium 40, bold              |
| Unit  | -      | -       | -         | -                       | H3 18, semibold                      |

Row: cards share the width equally, gap 16.

## Colours

| State   | Background                 | Text and unit         | Label                    |
| ------- | -------------------------- | --------------------- | ------------------------ |
| default | `--colour-neutral-50`      | `--colour-base-black` | `--text-default-heading` |
| warning | `--surface-warning-subtle` | `--text-warning`      | `--text-default-heading` |
| danger  | `--surface-danger-subtle`  | `--text-danger`       | `--text-default-heading` |

## Behaviour and accessibility

- Read-only; not focusable, no hover state (a tooltip is "optional" in the docs, not designed).
- Each card is `role="group"` with one name: "Force, 663,829 newtons". `unitLabel` gives the spoken unit.
- The number is never in a live region. Only the status is: a hidden `role="status"` (polite) says "Warning" or "Danger" when it changes, so the state is not colour alone for assistive technology.
- Value updates in place; the card does not resize on width of the digits within its column.
- Long labels are cut with an ellipsis; the value and unit do not wrap.
- The row is `role="group"` named "Live measurements"; narrow rows wrap cards (min 200px each).
- Loading, stale, hover and tooltip: not specified.

## Component API

`LiveValue`: `label`, `value` (ReactNode, formatted by the caller), `unit`, `unitLabel?`, `status?`, native div props.
`LiveValueRow`: `label?` (default "Live measurements"), native div props.

## Open questions

- Warning and danger cards are 12px padded left and right in Figma, default 16. 16 is used for all so the card does not shift when its state changes.
- Visible non-colour alert cue (icon, border, weight) and the stale/disconnected look are recommended by the docs but not designed.
- Loading state ("no numeric value stands in for a real one") has no visual.
- Card width rule and maximum cards per row are not defined; the docs ask for one.
- Value size: layers say 32px, design context says Display Medium 40px; 40px used.
- Unit is aligned on the text baseline; Figma bottom-aligns a fixed 34px box.
- Tooltip with full-precision value is described, not drawn.

## Gap analysis

| Requirement                     | Status  | Note                               |
| ------------------------------- | ------- | ---------------------------------- |
| Default, warning, danger        | Done    |                                    |
| Label, value, unit always shown | Done    | unit is required                   |
| Row with equal cards, gap 16    | Done    |                                    |
| Accessible name, polite status  | Done    |                                    |
| Equal padding across states     | Differs | 16 everywhere; Figma 12 for alerts |
| Non-colour cue, stale, loading  | Missing | not designed                       |
| Tooltip, hover                  | Missing | optional in docs, not drawn        |
