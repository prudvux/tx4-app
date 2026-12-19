# Stepper

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-3420 (read 2026-12-17)

## Purpose and usage

Showing progress through steps done in order. Usage rules are not specified.

## Anatomy

A list of steps. Each has an icon ("_Step icon base"), a connector to the next step, a label and
an optional description.

## Variants

| Property    | Values                             | Default              |
| ----------- | ---------------------------------- | -------------------- |
| Orientation | Horizontal, Vertical               | Horizontal (assumed) |
| Icon Type   | Number, Check (dot until complete) | Number (assumed)     |
| Icon Status | Incomplete, Current, Complete      | from `current`       |
| Icon Size   | sm, md                             | md (used by Stepper) |

## Sizes

| Size | Icon | Dot | Tick | Number text     |
| ---- | ---- | --- | ---- | --------------- |
| sm   | 24   | 8   | 12   | 12/18 semi-bold |
| md   | 32   | 10  | 16   | 14/20 semi-bold |

Gap 12. Connector 2px. Horizontal step 160 wide with 16px after the text. Vertical connector at
least 40. Label 16/24 semi-bold, description 14/20, 4 apart.

## Colours by variant and state

| Type, status       | Fill                  | Border                        | Content                      |
| ------------------ | --------------------- | ----------------------------- | ---------------------------- |
| Number, Incomplete | `--colour-neutral-50` | 1 `--border-light`            | `--text-default-label-light` |
| Number, Current    | `--colour-neutral-50` | 1 `--colour-teal-600`         | `--colour-teal-700`          |
| Check, Incomplete  | `--colour-neutral-50` | 1.5 sm, 2 md `--border-light` | dot `--colour-neutral-400`   |
| Check, Current     | `--colour-teal-600`   | ring: 2 white, 2 `#9e77ed`    | dot `--icon-inverse`         |
| Complete           | `--colour-teal-600`   |                               | tick `--icon-inverse`        |

Connector after a complete step `--colour-teal-600`, otherwise `--border-light`. Label
`--text-default-label-dark`, description `--text-default-label-light`.

## Behaviour and accessibility

- An ordered list named "Progress". The current step has `aria-current="step"`.
- Finished steps are announced with `completedLabel`; icons are hidden from screen readers.
- Not interactive: the Figma hover actions have no destination and no hover style is drawn.
- Steps shrink and text wraps when narrow.

## Component API

| Prop             | Type                             | Default        | Description                          |
| ---------------- | -------------------------------- | -------------- | ------------------------------------ |
| `steps`          | `{ label, description?, id? }[]` |                |                                      |
| `current`        | `number`                         |                | Index; `steps.length` = all complete |
| `orientation`    | `'horizontal' \| 'vertical'`     | `'horizontal'` |                                      |
| `size`           | `'sm' \| 'md'`                   | `'md'`         |                                      |
| `type`           | `'number' \| 'check'`            | `'number'`     |                                      |
| `completedLabel` | `string`                         | `'completed'`  |                                      |

Every other `<ol>` prop passes through.

## Open questions

1. **Purple ring** (`#9e77ed`) on the current dot icon is not a OneX colour; focus is teal
   elsewhere. It looks left over from another library. Built as drawn.
2. **Current label and description** are styled like other steps.
3. **Clickable steps**, hover, focus and error states are not designed.
4. **Padding:** the Figma frames have 24px around them; left to the page layout.

## Gap analysis

| Requirement                                   | Status  | Note                                                           |
| --------------------------------------------- | ------- | -------------------------------------------------------------- |
| Horizontal and vertical layout                | Done    | Compared in headless Edge                                      |
| sm and md, Number and Check, three statuses   | Done    | Compared in headless Edge                                      |
| Connector colour and length                   | Done    |                                                                |
| Accessible list, current step, completed text | Done    | Tested; no screen reader tried                                 |
| Narrow widths                                 | Partial | Horizontal breaks words below about 110 per step; use vertical |
| Forced colours                                | Partial | Styled, not checked in a high-contrast browser                 |
| Clickable steps, hover, error                 | Missing | Not designed (question 3)                                      |
