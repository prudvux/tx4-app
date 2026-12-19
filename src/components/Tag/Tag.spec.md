# Tag

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-3177> (read 2026-12-17)

## Purpose and usage

A non-interactive label for a category. Colour tells categories apart; it does not show a
status by itself. Always keep visible text. Use Chip when interaction is needed.

## Anatomy

Container, leading icon (optional), text.

## Variants

| Property | Values                                                | Default |
| -------- | ----------------------------------------------------- | ------- |
| Color    | Orange, Blue, Cyan, Pink, Purple, Red, Neutral, Green | Orange  |
| Size     | Regular, Large                                        | Regular |

## Sizes

| Size    | Height | Padding | Gap | Radius            | Text style                         | Icon size |
| ------- | ------ | ------- | --- | ----------------- | ---------------------------------- | --------- |
| Regular | 32     | 4 8     | 4   | `--radius-medium` | `--font-size-label-small` regular  | 24        |
| Large   | 40     | 4 8     | 4   | `--radius-medium` | `--font-size-label-medium` regular | 24        |

## Colours by variant and state

There are no states. Icon and text share one colour; there is no border.

| Color   | Background             | Text and icon          |
| ------- | ---------------------- | ---------------------- |
| orange  | `--colour-orange-100`  | `--colour-orange-800`  |
| blue    | `--colour-blue-100`    | `--colour-blue-800`    |
| cyan    | `--colour-cyan-200`    | `--colour-cyan-800`    |
| pink    | `--colour-fuchsia-200` | `--colour-pink-800`    |
| purple  | `--colour-fuchsia-100` | `--colour-purple-800`  |
| red     | `--colour-red-100`     | `--colour-red-800`     |
| neutral | `--colour-neutral-200` | `--colour-neutral-800` |
| green   | `--colour-green-200`   | `--colour-green-800`   |

## Behaviour and accessibility

A `<span>` with no role, not focusable. The icon is decorative. Text stays on one line and is
cut off with an ellipsis; the full string is then available as a `title`.

## Component API

| Prop       | Type                   | Default   | Description             |
| ---------- | ---------------------- | --------- | ----------------------- |
| `color`    | the eight colour names | `orange`  | Figma Color             |
| `size`     | `'regular' \| 'large'` | `regular` | Figma Size              |
| `icon`     | `ReactNode`            |           | Decorative leading icon |
| `children` | `ReactNode`            |           | The text                |

## Open questions

1. Pink uses the fuchsia background with pink text, and Purple the fuchsia background with
   purple text, although pink and purple scales exist. Built as drawn.
2. Backgrounds use step 100 for some colours and 200 for others. Built as drawn.
3. Long text is not designed. Assumed: one line with an ellipsis.
4. Orange is the default only because it is first in Figma; a neutral default may be better.

## Gap analysis

| Requirement                                   | Status  | Note                                                                     |
| --------------------------------------------- | ------- | ------------------------------------------------------------------------ |
| Eight colours, two sizes, Figma defaults      | Done    | Seen in headless Edge; tokens match the Figma values                     |
| Height, padding, gap, radius, text, icon size | Done    | Widths within 1px of Figma                                               |
| Optional leading icon, decorative             | Done    |                                                                          |
| Non-interactive, visible text required        | Done    |                                                                          |
| Long text ellipsis and title                  | Done    | Not checked visually                                                     |
| Vertical centring                             | Differs | Text raised 1px, as in Chip: Segoe UI draws below the middle of its line |
| Forced colours                                | Partial | Border added, not checked in a high-contrast browser                     |
