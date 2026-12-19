# StatusIndicator

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2004-23164> (read 2026-12-17)

## Purpose and usage

A round sign of the system's state, kept in view across the app (Global/Persistent).

## Anatomy

Ring, icon.

## Variants

| Property | Values                   | Default       |
| -------- | ------------------------ | ------------- |
| Status   | Online, Warning, Offline | none required |
| State    | Default, Hover           | Default       |

Hover is a CSS state.

## Sizes

| Height and width | Ring  | Radius          | Icon                                    |
| ---------------- | ----- | --------------- | --------------------------------------- |
| 36               | 1.333 | `--radius-full` | 32; offline 24 at rest, 32 when hovered |

## Colours by variant and state

| Status  | Ring and icon      | Hover fill                 |
| ------- | ------------------ | -------------------------- |
| online  | `--border-success` | `--surface-success-subtle` |
| warning | `--border-warning` | `--surface-warning-subtle` |
| offline | `--border-danger`  | `--surface-danger-subtle`  |

## Behaviour and accessibility

Without `onClick`, a `<span role="img">` with a name. With `onClick`, a `<button>`. Each status
has its own icon shape, so it does not rely on colour. Announcing a change of status is left to
the page.

## Component API

| Prop      | Type                                 | Default         | Description     |
| --------- | ------------------------------------ | --------------- | --------------- |
| `status`  | `'online' \| 'warning' \| 'offline'` |                 | Figma Status    |
| `label`   | `string`                             | the status name | Spoken name     |
| `onClick` | click handler                        |                 | Makes it button |

## Open questions

1. Only the offline icon grows on hover. Built as drawn; likely a slip.
2. What a click does is not designed. It is a button only when `onClick` is given.
3. The hover fill also shows on the non-clickable form, which may suggest it can be clicked.
4. Focus is not designed. Assumed: a 2px ring, 2px out.
5. No default status is set in code, so that none is shown by accident.

## Gap analysis

| Requirement                            | Status  | Note                                                                      |
| -------------------------------------- | ------- | ------------------------------------------------------------------------- |
| Three statuses, size, ring, icons      | Done    | Compared in headless Edge                                                 |
| Hover fill and larger offline icon     | Done    | Checked with the style forced on                                          |
| Accessible name, button when clickable | Done    | Not tried with a screen reader                                            |
| Focus ring                             | Differs | Not designed; 2px ring, not checked visually                              |
| Forced colours                         | Partial | Ring and icon use the text colour; not checked in a high-contrast browser |
