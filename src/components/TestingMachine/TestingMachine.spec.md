# TestingMachine

Source: <https://www.figma.com/design/jiPtRrHokDe7rUzG5yItVU/For-Discussion-with-Rene?node-id=1163-115476> (read 2026-12-19), and the screens 1163:115435 and 1163:115635 in the same section.

## Purpose and usage

Shows the assembled universal testing machine and which of its optional parts are linked.

## Anatomy

3D view of the machine; an unlink button beside each unlinked part; Full Machine and Focus Machine buttons; view toolbar (off by default); a part list that appears on keyboard focus. Always fitted: load frame, crosshead, both grips, remote control, control panel, safety door, base and stand. Optional: specimen, load cell, clip-on extensometer, makroXtens, videoXtens.

## Variants

| Property          | Values                                           | Default            |
| ----------------- | ------------------------------------------------ | ------------------ |
| specimen          | linked, unlinked, absent                         | linked             |
| loadCell          | linked, unlinked, absent                         | linked             |
| extensometer      | clipOnExtensometer, makroXtens, videoXtens, none | clipOnExtensometer |
| extensometerState | linked, unlinked                                 | linked             |

Only one extensometer can be fitted at a time. "Without" is `absent` for the specimen and load cell, and `none` for the extensometer.

## Sizes

| Part          | Size                                            |
| ------------- | ----------------------------------------------- |
| View          | full width, 640px high (`--part-viewer-height`) |
| Unlink button | 32px circle, 16px icon `general/link-break`     |

## Colours by variant and state

| Item          | State    | Background      | Icon or tint                       |
| ------------- | -------- | --------------- | ---------------------------------- |
| Part          | unlinked |                 | washed #d68bdd (sampled; no token) |
| Unlink button | default  | --border-danger | --text-action-primary              |
| Unlink button | hover    | --action-danger | --text-action-primary              |

## Behaviour and accessibility

Rotate and zoom as for every machine part; buttons stay pinned to their part. Each button is a native button named "<part> is not linked", so the state does not rely on colour. Without WebGL the buttons are listed under the message.

## Zoom and selection

Source: frame 1163:115473 and its click interaction to 1163:115635.

- Full Machine frames the whole machine with nothing faded, and clears the selection.
- Focus Machine frames the selected part and fades the others; with no selection it frames the test area.
- Clicking a part selects it and switches to focus. Clicking empty space returns to the full machine.
- A selected extensometer keeps the specimen solid.
- The zoom changes at once, as the prototype does.
- Buttons: 150 by 40 pills, 16px apart. Selected: --colour-neutral-800 with white text and shadow. Other: white, --colour-neutral-300 border, --colour-neutral-600 text.

## Component API

| Prop               | Type                               | Default              | Description           |
| ------------------ | ---------------------------------- | -------------------- | --------------------- |
| specimen, loadCell | 'linked' \| 'unlinked' \| 'absent' | 'linked'             | State of each part    |
| extensometer       | Extensometer \| 'none'             | 'clipOnExtensometer' | Which one is fitted   |
| extensometerState  | 'linked' \| 'unlinked'             | 'linked'             | Its link state        |
| onUnlinkedClick    | (part) => void                     |                      | Unlink button pressed |
| view               | 'front' \| 'iso' \| 'side'         | 'front'              | Camera angle          |
| controls           | boolean                            | true                 | View and zoom buttons |

## Open questions

- The design's "Extensometer Not Linked" card and side panel belong to the screen and are not built here; `onUnlinkedClick` and `onSelectedChange` are the hooks for them.
- Without a load cell a plain adapter is drawn to carry the upper grip.
- The side sensors stand forward of the column; the makroXtens knife edges reach back to the specimen.
- The lead screw is not part of the machine, as it was not in the list of parts.
- The design shows the "Zwick / Roell" logo on the column and cabinet; the model does not.

## Gap analysis

| Requirement                         | Status  | Note                                     |
| ----------------------------------- | ------- | ---------------------------------------- |
| Each optional part with and without | Done    | Tested per part                          |
| Unlinked part washed pink           | Done    | 3D tint rather than a flat image overlay |
| Red unlink button beside the part   | Done    | Tested; position checked by eye          |
| Matches the full-machine screen     | Differs | Model is drawn in 3D; no logo            |
| Rotate and zoom                     | Partial | Not covered by tests: jsdom has no WebGL |

## Warning signs

`warnings` takes linkable parts that need attention. Each gets a warning triangle beside it, as on the machine overview screen. It is not interactive.
