# Rotator Card

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2244-23234 (`Rotator Card V2`, read 2026-12-19)

## Purpose and usage

One item, such as a device, in a list that rotates: the current one and the ones waiting. `Rotator` (node 2244-23167) moves cards between the two variants.

## Anatomy

1. Picture, in a square as tall as the card.
2. Title.
3. Subtitle (optional).
4. Tag (optional).

## Variants

| Property                     | Values               | Default |
| ---------------------------- | -------------------- | ------- |
| variant (Figma `Property 1`) | `default`, `smaller` | default |

## Sizes

| Size    | Width x height | Border | Radius | Title | Subtitle | Tag text |
| ------- | -------------- | ------ | ------ | ----- | -------- | -------- |
| default | hugs x 142.5   | 2      | 12     | 20    | 14       | 12.5     |
| smaller | 80% of default | 1.6    | 9.6    | 16    | 11.2     | 10       |

Header padding 24 / 16 / 8, gap 8; body padding 4 / 12 / 24; picture 90 x 50.

## Colours by variant and state

| Variant | Border                  | Content     | Shadow          |
| ------- | ----------------------- | ----------- | --------------- |
| default | `--card-border-stroke`  | full        | `--shadow-card` |
| smaller | `--card-border-default` | 50% opacity | the same at 80% |

Tag: `--colour-orange-100` with `--colour-orange-700` text.

## Behaviour and accessibility

An `article` with a heading. With `onSelect` the whole card is a button named by the title. The prototype only marks a click on the picture, with no destination.

## Component API

| Prop                      | Type                     | Default   |
| ------------------------- | ------------------------ | --------- |
| variant                   | `'default' \| 'smaller'` | `default` |
| title                     | string                   | -         |
| subtitle                  | ReactNode                | -         |
| image                     | string                   | -         |
| imageAlt                  | string                   | `''`      |
| tag                       | ReactNode                | -         |
| headingLevel              | `2 \| 3 \| 4`            | 3         |
| onSelect                  | `() => void`             | -         |
| id, className, style, ref | as `Card`                | -         |

## Open questions

- Hover and focus are not drawn; `Card`'s are used.
- The tag is drawn at 7/8 of the `Tag` component's size, with a lighter text colour. Intended?
- Faded text at 50% is low in contrast, as designed.

## Gap analysis

| Requirement                      | Status | Note                             |
| -------------------------------- | ------ | -------------------------------- |
| Default: size, spacing, colours  | Done   | Compared in the browser          |
| Smaller: 80%, faded, grey border | Done   | CSS `zoom`                       |
| Tag size and colour              | Done   | Override of `Tag`                |
| Picture 90 x 50 in a square      | Done   |                                  |
| Select on click                  | Done   | Whole card, not only the picture |
| Rotating between cards           | Done   | In `Rotator`                     |
