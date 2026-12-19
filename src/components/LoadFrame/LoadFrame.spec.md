# LoadFrame

Source: `Universal Testing Machine – 3D Viewer.html`, part `frame` (read 2026-12-19). There is no Figma design.

## Purpose and usage

Shows the load frame of the testing machine on its own, in 3D, with its name and description.

## Anatomy

3D view, view controls (optional), caption with name and description.

The model: left column, right column with guide rail, top beam, extrusion grooves, screws, red "Z010" strip, black bellows, position scale with two travel stops.

## Variants

| Property | Values           | Default |
| -------- | ---------------- | ------- |
| view     | front, iso, side | iso     |
| controls | true, false      | true    |

## Sizes

Full width of its container. View height 480px, set with `--part-viewer-height`.

## Colours by variant and state

Frame: `--surface-workspace`, `--border-light`, text `--text-default-body`. Focus ring: `--border-default`. Buttons: `Button` tertiary. The model's colours are the machine's own, not UI tokens.

## Behaviour and accessibility

Drag or arrow keys rotate. Pinch, +/- keys, buttons, or the wheel while the view has focus zoom. The view is focusable and named. Without WebGL an alert replaces the view and the caption stays.

## Component API

| Prop     | Type                       | Default | Description                |
| -------- | -------------------------- | ------- | -------------------------- |
| view     | 'front' \| 'iso' \| 'side' | 'iso'   | Camera angle to start from |
| controls | boolean                    | true    | Show view and zoom buttons |
| …rest    | figure props               |         | Passed to the figure       |

## Open questions

- The lead screw is not in the requested list of parts, so the frame is shown without it.
- "Z010" comes from the reference photo; confirm it is the name to show.

## Gap analysis

| Requirement                          | Status  | Note                                             |
| ------------------------------------ | ------- | ------------------------------------------------ |
| Columns, beam, strip, bellows, scale | Done    | Ported from the HTML; checked on the style guide |
| view and controls props              | Done    | Defaults as above                                |
| Caption with name and description    | Done    |                                                  |
| Rotate and zoom by pointer and keys  | Done    | Not covered by tests: jsdom has no WebGL         |
| Fallback without WebGL               | Done    | Tested                                           |
| Matches the HTML lighting            | Differs | Newer three.js; no floor shadow for a lone part  |
