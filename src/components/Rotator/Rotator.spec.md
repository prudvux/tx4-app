# Rotator

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2244-23167 (`Element Crop`, read 2026-12-19)

## Purpose and usage

Choosing one of a few items, such as devices, on a dial. The chosen one sits at the marker; its neighbours wait faded above and below. Not for long lists: only two on each side are in view.

## Anatomy

1. Two outer rings, the larger with a soft glow.
2. White disc with a tapered arc on its right side.
3. Marker (target rings) at 0 degrees.
4. One dot and one `RotatorCard` per item.

## Variants

| Property (Figma `Property 1`) | Values                                      | Default          |
| ----------------------------- | ------------------------------------------- | ---------------- |
| Which item is at the marker   | Default, Variant2, Variant3 (items 2, 1, 3) | `defaultIndex` 0 |

## Sizes

Dial design is 1200 high: disc 840, rings 1080 and 1500, dot 17, marker 42.

| Distance from current | Dot angle | Card left | Card middle |
| --------------------- | --------- | --------- | ----------- |
| 0                     | 0         | 453       | 0           |
| 1                     | 38        | 340       | 325         |
| 2                     | 78        | 87        | 535         |

Measured from the centre of the dial. The whole drawing scales down to fit its box, never up.

## Colours

Rings `--colour-teal-100`, marker `--colour-teal-200` / `400` / `500`, dots `--colour-teal-500`, disc `--surface-workspace`. Arc: Figma's SVG. Cards as `RotatorCard`.

## Behaviour and accessibility

Click a dot or a faded card, swipe up or down, or use Up, Down, Home and End on the dots. No wrap round, as in the variants. A labelled group; dots are buttons named by their item, the current one marked `aria-current`. Faded cards are inert. A change is read out.

## Component API

| Prop          | Type                      | Default | Description                                  |
| ------------- | ------------------------- | ------- | -------------------------------------------- |
| items         | `RotatorItem[]`           | -       | id, title, subtitle, image, imageAlt, status |
| activeIndex   | number                    | -       | Controlled                                   |
| defaultIndex  | number                    | 0       |                                              |
| onIndexChange | `(index: number) => void` | -       |                                              |
| crop          | boolean                   | false   | Figma's Element Crop                         |
| aria-label    | string                    | -       | Required                                     |
| ...rest       | div props                 | -       |                                              |

## Open questions

- No motion or controls are drawn: the slide, swipe, keys and dot clicks are assumptions.
- The frame is named `Element Crop` (345 wide) but draws past its edges. Default here shows the right half of the dial; `crop` moves it further off the left.
- Should it wrap from last to first?

## Gap analysis

| Requirement                              | Status  | Note                                                            |
| ---------------------------------------- | ------- | --------------------------------------------------------------- |
| Rings, disc, arc, marker, dots           | Done    | Compared in the browser; arc at 80% opacity to match the render |
| Card places in all three variants        | Done    | Compared in the browser                                         |
| Linked tag, In use tag, Link button      | Done    |                                                                 |
| Scales to its box                        | Done    |                                                                 |
| Click, keys, faded cards inert, read out | Done    | Tests                                                           |
| Swipe                                    | Partial | Not covered by a test or tried on a touch screen                |
| Motion between places                    | Partial | Added, not drawn in Figma; not checked in motion                |
