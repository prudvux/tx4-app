# Step Card

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2244-16811 (the middle card of `Scroll Frame`; read 2026-12-19)

Asked for by the product owner: the step card on its own, without the carousel. It is not a separate component in Figma. `StepScroller` is built from it.

## Purpose and usage

One step of a task, or a short form with its own buttons. Use `StepScroller` when the steps before and after should be in view.

## Anatomy

1. Title.
2. Content.
3. Footer (optional): Previous (secondary) and Next or Save (primary), at the end.

## Sizes

Up to 480px wide, at least 540px high and taller with its content (no scrolling). Radius 12, shadow `--shadow-card`, header 73 high with padding 16 and a divider, body padding 24 (16 below) with gap 8, footer padding 12, large buttons at least 140px wide.

## Colours

As `Card` and `Button`.

## Behaviour and accessibility

An `article` with a heading. A button appears only when its handler is given; `nextDisabled` disables the main one. The caller decides what each step is, and moves focus if it swaps the card's content.

## Component API

| Prop          | Type          | Default    |
| ------------- | ------------- | ---------- |
| title         | string        | -          |
| headingLevel  | `2 \| 3 \| 4` | 3          |
| actions       | ReactNode     | -          |
| children      | ReactNode     | -          |
| onPrevious    | `() => void`  | -          |
| onNext        | `() => void`  | -          |
| previousLabel | string        | "Previous" |
| nextLabel     | string        | "Next"     |
| nextDisabled  | boolean       | false      |
| ...rest       | article props | -          |

## Open questions

The fixed 540px of the design is used as a minimum here, so long content is never cut off or scrolled.

## Gap analysis

| Requirement                        | Status | Note                    |
| ---------------------------------- | ------ | ----------------------- |
| Title, content, footer as designed | Done   | Compared in the browser |
| No carousel, dots or scrolling     | Done   |                         |
| Buttons by handler                 | Done   |                         |
