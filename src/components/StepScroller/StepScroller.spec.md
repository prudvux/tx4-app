# Step Scroller

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2244-16811 (read 2026-12-19)

The frame is called `Scroll Frame` (inner component `Scroller`) on the "Additional Components" page, with three variants `Property 1` = Default, Variant2, Variant3: the first, middle and last step. No written documentation.

## Purpose and usage

A short guided task, one step at a time, stacked vertically: the current step in full, the previous and next ones smaller and faded above and below. Use for a few ordered steps that each fit a card. Not for long forms or unordered sections.

## Anatomy

1. Progress dots at the start, one per step.
2. Active card: title, scrolling body, footer with Previous, Next or Save.
3. Neighbour cards at 80%, fading out toward the top and bottom edges.

## Variants

| Figma    | Here                      |
| -------- | ------------------------- |
| Default  | first step: Next only     |
| Variant2 | middle: Previous and Next |
| Variant3 | last: Previous and Save   |

The position decides the footer; it is not a prop.

## Sizes

| Part        | Value                                                            |
| ----------- | ---------------------------------------------------------------- |
| Frame       | 679 x 900 (fills its container; minimum height 640)              |
| Active card | 480 x 540, radius 12 (`--radius-xlarge`), shadow `--shadow-card` |
| Neighbours  | scaled 0.8, 20px from the active card                            |
| Fade        | the outer 175px of a 900px frame                                 |
| Header      | padding 12, title H2 20 semibold, no line                        |
| Body        | padding 24 / 12, gap 8, scrolls                                  |
| Footer      | padding 12, top line; large buttons at least 140 wide            |
| Dots        | 12px, 16 apart, 47px from the card                               |

## Colours

| Part       | Token                                                    |
| ---------- | -------------------------------------------------------- |
| Card       | `--card-surface-default`, border `--card-border-default` |
| Title      | `--card-text-heading`                                    |
| Active dot | `--button-primary-background-default`                    |
| Other dots | `--colour-neutral-200`                                   |
| Buttons    | Button primary (Next, Save) and secondary (Previous)     |

## Behaviour and accessibility

- Next and Previous move one step. Clicking a faded card, or swiping vertically outside the active card, does too (the design's click and drag). Moving forward this way obeys `nextDisabled` as well.
- Every step stays mounted, so typed values are kept. Only the current step can be reached by keyboard and screen reader.
- After a move, focus goes to the new card, which is named "Step 2 of 3: <title>".
- The dots are a picture of progress; they are not buttons, so steps cannot be skipped.
- The movement is 300ms and is off for people who ask for reduced motion.

## Component API

| Prop          | Type                                                | Default    | Description                           |
| ------------- | --------------------------------------------------- | ---------- | ------------------------------------- |
| steps         | `{ id, title, content, actions?, nextDisabled? }[]` | -          |                                       |
| activeStep    | number                                              | -          | Controlled position, from 0           |
| defaultStep   | number                                              | 0          | Starting position when not controlled |
| onStepChange  | `(index) => void`                                   | -          |                                       |
| onFinish      | `() => void`                                        | -          | The last step's button                |
| finishLabel   | string                                              | "Save"     |                                       |
| nextLabel     | string                                              | "Next"     |                                       |
| previousLabel | string                                              | "Previous" |                                       |
| headingLevel  | `2 \| 3 \| 4`                                       | 3          |                                       |
| aria-label    | string (required)                                   | -          | Names the whole flow                  |

## Open questions

- The name: Figma's "Scroll Frame" says little, so it is `StepScroller`. There is also an existing `Stepper` (a horizontal indicator), which this is not.
- The frame is on "Additional Components" without documentation; validation, saving and narrow screens are not designed.
- The faded look is done by fading the cards out, so it works on any background; the design lays white over them.
- Dots as buttons, mouse-wheel and keyboard shortcuts are not designed and not added.

## Gap analysis

| Requirement                                         | Status  | Note                                                          |
| --------------------------------------------------- | ------- | ------------------------------------------------------------- |
| First, middle and last step footers                 | Done    | First and middle compared in the browser; last by test        |
| Card 480 x 540, neighbours 0.8 and 20px apart, fade | Done    |                                                               |
| Dots, 12px, 16 apart, beside the card               | Done    |                                                               |
| Next, Previous, click and drag on faded cards       | Done    | Drag is a swipe of 50px or more, not a follow-the-finger drag |
| Typed values kept; only the current step reachable  | Done    |                                                               |
| Focus to the new step; reduced motion               | Done    |                                                               |
| Narrow screens                                      | Partial | The card shrinks to the width; not designed or viewed         |
| Height under 640px                                  | Missing | The card is a fixed 540px; not designed                       |
