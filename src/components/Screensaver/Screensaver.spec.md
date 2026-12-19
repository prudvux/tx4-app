# Screensaver

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=282-6101 (read 2026-12-18)

Screens `ELASTIC` (2008:64995, 2008:65007), `YIELDING` (2008:65033), `BRAKING` (2008:65020, title text "BREAKING") and `FRACTURED` (2008:65046), each 1920 x 1080. The page is "Away Mode / Screensaver".

## Purpose and usage

Shown over the whole application while a test runs and nobody is working at the screen (away mode). From a distance it shows which material is being tested, the phase of the test and how far along it is. It uses the Count component for the percentage.

- Use it for a display read from across the room. Do not use it as a normal modal.
- It covers the app with a scrim. Anything behind it stays in place and is not interactive while it shows.
- One interaction in the design: a click on the screen leaves away mode (the prototype returns to the first screen).

## Anatomy

1. Scrim over the whole screen (the app shell stays visible faintly behind it).
2. A coloured card, inset 40px from every edge, radius 16px.
3. Material name (small, top).
4. Phase label (very large).
5. Count, right-aligned in its own box, centred below.

Header, side navigation and content behind the scrim are the app's own (the design shows the standard Header and Side Navigation there); the screensaver does not render them.

## Variants

| Property | Values                                               | Default      | Figma            |
| -------- | ---------------------------------------------------- | ------------ | ---------------- |
| phase    | `elastic` \| `yielding` \| `breaking` \| `fractured` | from `value` | the four screens |

Phase by value (from the Count variants of each column): elastic 0 to 25, yielding 26 to 60, breaking 61 to 90, fractured 91 to 100.

## Sizes

One size, designed at 1920 x 1080.

| Part     | Size / spacing                                            | Text style                                |
| -------- | --------------------------------------------------------- | ----------------------------------------- |
| Card     | 1840 x 1000, 40px inset, radius `--radius-xxlarge` (16px) | -                                         |
| Material | 64px                                                      | Segoe UI Semibold, line-height normal     |
| Phase    | 260px, 70px under the material                            | Segoe UI Bold, text trimmed to cap height |
| Count    | 120px, 100px under the phase, box 332px wide              | Segoe UI Bold                             |

The sizes are tied to the card width (1840px) so that the screen scales with the window.

## Colours by variant and state

| Variant   | Card background                 | Text                               |
| --------- | ------------------------------- | ---------------------------------- |
| elastic   | `--colour-green-600` (#16a34a)  | `--colour-neutral-50` (#f7f8f9)    |
| yielding  | #f5bc00 (no token)              | `--text-default-heading` (#212324) |
| breaking  | `--colour-orange-500` (#f97316) | `--text-default-heading`           |
| fractured | `--colour-red-500` (#de2028)    | `--colour-neutral-50`              |

Scrim: `--surface-scrim-base` at `--surface-scrim-opacity` (50%), which is the design's #a8abaf80.

## Behaviour and accessibility

- Role `dialog`, `aria-modal`, named by the material. The card takes focus when it opens, so keys reach it.
- Click, Enter, Space or Escape calls `onDismiss`.
- The phase label is a polite live region, so a screen reader hears "Yielding" when the phase changes. The percentage is the Count's meter; it is not announced on every step.
- With `prefers-reduced-motion`, the count jumps (the Count's own behaviour).
- Not in the design: the prototype also moves from Elastic to Yielding after 1.95 seconds. That is a demo of the phases, not behaviour; the screensaver follows `value`.
- Long material names are cut with an ellipsis on one line.

## Component API

| Prop            | Type                                                   | Default           | Description                                     |
| --------------- | ------------------------------------------------------ | ----------------- | ----------------------------------------------- |
| material        | `string`                                               | -                 | Material name, shown in the top line (required) |
| value           | `number`                                               | `0`               | Progress, 0 to 100                              |
| phase           | `'elastic' \| 'yielding' \| 'breaking' \| 'fractured'` | from `value`      | Colour and label                                |
| phaseLabel      | `string`                                               | phase in capitals | Replaces the label text (for translation)       |
| animate         | `boolean`                                              | `true`            | The Count steps up to `value`                   |
| onDismiss       | `() => void`                                           | -                 | Called on click, Enter, Space or Escape         |
| className, rest | `ComponentProps<'div'>`                                | -                 | Passed to the scrim; `ref` is forwarded         |

## Open questions

- The design's phase ranges are read from the Count variants (see above); confirm them. They look like fractions of the test, not material values.
- The label of the third phase is written "BREAKING" on the screen but the frame is named "BRAKING". I used "Breaking" (`breaking`).
- Dismissing: the design shows only that a click returns to the start. Escape, Enter and Space were added for the keyboard.
- Whether the app's own timeout (when to show away mode) belongs to the app. Assumed so.
- The yellow #f5bc00 has no token.

## Gap analysis

| Requirement                                              | Status  | Note                                                                                                                                                      |
| -------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Four phases with their card colours                      | Done    | Yielding's #f5bc00 is hard-coded (no token); the others use tokens                                                                                        |
| Scrim over the whole screen                              | Done    | `--surface-scrim-base` at `--surface-scrim-opacity` (equals #a8abaf80)                                                                                    |
| Card inset 40px, radius 16px                             | Done    | `--radius-xxlarge`                                                                                                                                        |
| Material 64px, phase 260px, count 120px, gaps 70 and 100 | Done    | Written as shares of the card width so it scales; equals the design at 1920 x 1080. Checked in the browser at a smaller size, not against a 1920px render |
| Phase text trimmed to cap height                         | Done    | `text-box: trim-both cap alphabetic`; browsers without it show slightly more space around the phase                                                       |
| Light or dark text per phase                             | Done    |                                                                                                                                                           |
| Click leaves away mode                                   | Done    | `onDismiss`                                                                                                                                               |
| Elastic to Yielding after 1.95s                          | Differs | A prototype demo; the component follows `value`                                                                                                           |
| Header and side navigation behind the scrim              | Differs | The app's own; not rendered here                                                                                                                          |
| Keyboard dismissal, focus, dialog role, live phase       | Done    | Not in the design                                                                                                                                         |
| Material text too long                                   | Done    | One line with an ellipsis; not in the design                                                                                                              |
