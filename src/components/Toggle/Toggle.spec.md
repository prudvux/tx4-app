# Toggle

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-2353 (read 2026-12-17)

## Purpose and usage

Turns a setting on or off. Usage rules are not specified; assumed for settings that apply at
once, with a checkbox for choices sent with a form.

## Anatomy

Track and handle. A label after it is optional (not drawn).

## Variants

| Property | Values                            | Default |
| -------- | --------------------------------- | ------- |
| Toggled  | Off, On                           | Off     |
| State    | Default, Hover, Focused, Disabled | Default |

## Sizes

One size: track 35 × 20, `--radius-full`; handle 14px, 4px from the end.

## Colours by variant and state

| Toggled | State    | Track                               | Handle                 |
| ------- | -------- | ----------------------------------- | ---------------------- |
| Off     | default  | `--colour-neutral-300`              | `--colour-base-white`  |
| Off     | hover    | `--colour-neutral-500`              | `--colour-base-white`  |
| Off     | disabled | `--colour-neutral-200`              | `--colour-neutral-400` |
| On      | default  | `--actions-surface-selected`        | `--colour-base-white`  |
| On      | hover    | `--button-primary-background-hover` | `--colour-base-white`  |
| On      | disabled | `--colour-teal-200`                 | `--colour-teal-50`     |

Focused: a 1px `--actions-border-focus` ring with a 2px gap.

There are no toggle tokens in Figma.

## Behaviour and accessibility

- A native checkbox with `role="switch"`. Click or Space changes it; the label is part of it.
- Needs a `label` or an ARIA name (enforced by the types).
- Target at least 24px high. The handle's slide is skipped with reduced motion.
- Shapes stay visible in forced-colours mode.

## Component API

| Prop    | Type        | Default | Description            |
| ------- | ----------- | ------- | ---------------------- |
| `label` | `ReactNode` |         | Shown after the switch |

Every other `<input>` prop passes through (`checked`, `defaultChecked`, `onChange`, `name`,
`disabled`, `ref`…). `className` goes on the wrapping label.

## Open questions

1. **Label:** not drawn, so its position, type and spacing are assumed.
2. **Off contrast:** the grey track is 1.6:1 on white, below the 3:1 expected for a control.
3. **Focused handle and ring colour** use button and radio button variables; there are no toggle
   tokens.
4. **Loading and read-only** are not designed.

## Gap analysis

| Requirement                              | Status | Note                                       |
| ---------------------------------------- | ------ | ------------------------------------------ |
| Off and on, sizes, handle position       | Done   | Compared with the Figma screenshot         |
| Hover, focus, disabled colours           | Done   | Hover and focus forced on a temporary page |
| Switch role, label, disabled, controlled | Done   | Tests                                      |
| 24px target, reduced motion              | Done   |                                            |
| Forced-colours shapes                    | Done   | Not rendered                               |
| Label style                              | Done   | Assumed, open question 1                   |
