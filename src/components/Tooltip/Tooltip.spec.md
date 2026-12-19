# Tooltip

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-3421> (read 2026-12-17)

## Purpose and usage

A short note that explains a control, shown while it is hovered or focused. Keep it brief and
do not put anything interactive in it.

## Anatomy

Trigger (the caller's element), text box, arrow.

## Variants

| Property  | Values                | Default |
| --------- | --------------------- | ------- |
| Direction | Right, Left, Down, Up | Right   |

As drawn: Right and Left are the side of the trigger the tooltip is on. Down and Up are where
the arrow points, so Down is above the trigger and Up is below it.

## Sizes

| Height      | Max width      | Padding | Radius            | Text                              | Arrow  | Gap to trigger |
| ----------- | -------------- | ------- | ----------------- | --------------------------------- | ------ | -------------- |
| 35 (1 line) | 240 with arrow | 8 12    | `--radius-medium` | `--font-size-label-small` regular | 10 x 5 | 8              |

Shadow `0 2px 4px -2px` and `0 4px 6px -1px`, both `#0000001a` (no token).

## Colours by variant and state

| Part       | Colour                 |
| ---------- | ---------------------- |
| Background | `--tooltip-background` |
| Text       | `--tooltip-text`       |

Text is left aligned for Right and Left, centred for Down and Up.

## Behaviour and accessibility

Shows on pointer hover and on focus, without a delay. Stays while the pointer is on it. Escape
closes it. The text has `role="tooltip"` and describes the trigger through `aria-describedby`.
Long text wraps. It does not flip or move to stay inside the window.

## Component API

| Prop        | Type                                  | Default | Description            |
| ----------- | ------------------------------------- | ------- | ---------------------- |
| `text`      | `ReactNode`                           |         | The note               |
| `direction` | `'right' \| 'left' \| 'down' \| 'up'` | `right` | Figma Direction        |
| `open`      | `boolean`                             |         | Forces shown or hidden |
| `children`  | one focusable element                 |         | The trigger            |

## Open questions

1. Direction names are mixed (see Variants). Kept as drawn.
2. Show and hide delays and animation are not designed; none are used.
3. Behaviour near a window edge or inside a scrolling box is not designed. It does not flip and
   can be clipped there.
4. Touch is not designed. A tap shows it only where the tap focuses the trigger.
5. A disabled control cannot take focus, so its tooltip is not reachable by keyboard.

## Gap analysis

| Requirement                                     | Status  | Note                                                                             |
| ----------------------------------------------- | ------- | -------------------------------------------------------------------------------- |
| Four directions, arrow, centring on the trigger | Done    | Seen in headless Edge, forced open                                               |
| Size, padding, radius, 8px gap, colours, shadow | Done    |                                                                                  |
| Max width 240 and wrapping                      | Done    | Not checked visually                                                             |
| Hover, focus, Escape, description               | Done    | Tested; not tried by hand or with a screen reader                                |
| Stays inside the window                         | Missing | Not designed (question 3)                                                        |
| Forced colours                                  | Partial | Border added and arrow hidden; not checked in a high-contrast browser            |
| Vertical centring                               | Differs | Padding 7 and 9 rather than 8 and 8: Segoe UI draws below the middle of its line |
