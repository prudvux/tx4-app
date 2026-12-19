# Message

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2244-22725 (layer `content`, `I2244:22725;2008:61529;2244:22697`; read 2026-12-19)

The design has one instance: a warning box inside the body of a Detail Drawer. It is a plain frame, not a component with variants, and the file has no alert or toast page. The variants info, alert, error and success were asked for by the product owner; `alert` is the drawn one, the other three follow its layout with the matching semantic tokens.

## Purpose and usage

A short message placed inline, next to what it is about: a calibration about to expire, a failed save, a finished step. Not for machine alarms or safety conditions, and not a floating toast.

## Anatomy

1. Severity icon (16px).
2. Title (optional).
3. Description (optional).
4. Close button (optional; present but hidden in the design).

## Variants

| Property | Values                      | Default |
| -------- | --------------------------- | ------- |
| severity | info, alert, error, success | `info`  |

## Sizes

| Padding                                     | Gap                                  | Radius               | Border | Title                                   | Description                     | Icon                                   |
| ------------------------------------------- | ------------------------------------ | -------------------- | ------ | --------------------------------------- | ------------------------------- | -------------------------------------- |
| 12 / 16 (`--spacing-150` / `--spacing-200`) | 8 (`--spacing-100`); title to text 8 | 8 (`--radius-large`) | 1px    | `--font-size-label-large` (18) semibold | `--font-size-label-medium` (16) | 16px glyph (24px art, padding trimmed) |

Width fills the container.

## Colours

| Severity | Background           | Border             | Title and icon   |
| -------- | -------------------- | ------------------ | ---------------- |
| alert    | `--colour-orange-50` | `--border-warning` | `--text-warning` |
| info     | `--colour-blue-50`   | `--border-info`    | `--text-info`    |
| error    | `--colour-red-50`    | `--border-danger`  | `--text-danger`  |
| success  | `--colour-green-50`  | `--border-success` | `--text-success` |

Description: `--text-default-body` in all four. The `-50` scale colours are used because the semantic `--surface-*-subtle` tokens are the darker `-100`.

## Behaviour and accessibility

- The icon has a text name ("Information", "Warning", "Error", "Success"), so severity is not carried by colour alone.
- A message that is on the page from the start is plain content. Set `live` for one that appears later: `error` and `alert` then use `role="alert"`, the others `role="status"`.
- The title is one line, cut with an ellipsis (as drawn), with the full text in its tooltip. The description wraps and keeps its line breaks.
- `onClose` shows a button named "Dismiss" (`closeLabel`); the caller removes the message.

## Component API

| Prop               | Type                                        | Default     | Description                          |
| ------------------ | ------------------------------------------- | ----------- | ------------------------------------ |
| severity           | `'info' \| 'alert' \| 'error' \| 'success'` | `info`      |                                      |
| title              | string                                      | -           | Heading line                         |
| children           | ReactNode                                   | -           | Description                          |
| icon               | ReactNode                                   | by severity | Replaces the icon; `null` removes it |
| live               | boolean                                     | false       | Announce it when it appears          |
| onClose            | `() => void`                                | -           | Shows the close button               |
| closeLabel         | string                                      | "Dismiss"   |                                      |
| className, ...rest | div props                                   | -           |                                      |

## Open questions

- Only the warning version is designed. Please confirm the other three, and add the component to the design system.
- The description colour is drawn as #334155, which has no token; used `--text-default-body`.
- Success has no circled check icon in the set; a plain check is used. Error uses the circled exclamation.
- The close button is hidden in the design, so its look is assumed (24px, the message's title colour).
- The title-to-text gap is 7px in the design; used `--spacing-100` (8).
- The design's 0.75px backdrop blur is left out; the background is opaque.

## Gap analysis

| Requirement                                                   | Status  | Note                          |
| ------------------------------------------------------------- | ------- | ----------------------------- |
| Severities info, alert, error, success                        | Done    | Only alert is designed        |
| Padding, gap, radius, border, type sizes, icon                | Done    | Alert compared in the browser |
| Title one line with tooltip; text wraps and keeps line breaks | Done    |                               |
| Named icon, so not colour alone                               | Done    |                               |
| `live` roles                                                  | Done    |                               |
| Close button and name                                         | Done    | Look assumed                  |
| Description colour #334155                                    | Differs | `--text-default-body`         |
| Title-to-text gap 7px                                         | Differs | 8px                           |
| Backdrop blur 0.75px                                          | Missing | Left out on purpose           |
