# EmptyState

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=347-22315 (component set "States", node 2008:45534, read 2026-12-18)

## Purpose and usage

Shown in place of content that cannot be displayed yet: it says why and offers one next step.

- **Loading**: data is being fetched. Action: "Stop Loading" (destructive button).
- **Zero**: nothing has been created yet. Action: "Create New".
- **Empty**: a search or filter returned no records. Action: "Open Filters".
- **Error**: loading failed. Action: "Contact Support". The title is red.

The page's documentation text (Purpose, When to use, Risks) asks that every state pairs colour with an icon or text, gives a specific action label, and uses skeletons or spinners for loading. Do not use it for static content, simple notifications (toast) or multi-step flows (stepper).

## Anatomy

1. Illustration (optional, a Figma video per type; 360px tall in `full`, 260px in `card`)
2. Title
3. Description
4. Action (optional, one button)

All parts are centred in a column on a light grey panel.

## Variants

| Property | Values                              | Default |
| -------- | ----------------------------------- | ------- |
| type     | `loading`, `zero`, `empty`, `error` | `empty` |
| size     | `full`, `card`                      | `full`  |

## Sizes

| Size | Panel padding   | Column max width | Gap  | Illustration height | Title                                   | Description                                             |
| ---- | --------------- | ---------------- | ---- | ------------------- | --------------------------------------- | ------------------------------------------------------- |
| full | `--spacing-500` | 500px            | 32px | 360px               | 32px bold (`--font-size-display-small`) | 18/28 (`--font-size-body`, `--line-height-large`)       |
| card | `--spacing-500` | 384px            | 32px | 260px               | 24px semibold (`--font-size-h1`)        | 16/20 (`--font-size-body-small`, `--line-height-small`) |

Panel radius `--radius-xlarge`. Title and description gap 8px (`--spacing-100`).

## Colours by variant and state

| Variant          | Part        | Colour                                                  |
| ---------------- | ----------- | ------------------------------------------------------- |
| all              | Panel       | `--colour-neutral-50`                                   |
| all              | Title       | `--text-default-heading`                                |
| error            | Title       | `--colour-red-500` (Figma "Surface/Brand Red", #de2028) |
| all              | Description | `--text-default-body`                                   |
| loading          | Action      | Button destructive, large                               |
| zero/empty/error | Action      | Button secondary, large                                 |

No hover or focus states belong to the panel; the action is a Button.

## Behaviour and accessibility

- A `section`. `loading` has `role="status"` and `aria-busy="true"` (polite); `error` has `role="alert"`; `zero` and `empty` have no live role.
- The title is a heading, level 2 by default (`headingLevel` 2–4).
- The illustration is decorative by default: callers pass an `<img alt="">` or an SVG. Meaning is carried by the text, not by colour.
- Long text wraps; the title breaks anywhere if needed. The panel fills its parent (`min-height: 100%`), so the parent sets the height.

## Component API

| Prop           | Type                                        | Default                | Description                               |
| -------------- | ------------------------------------------- | ---------------------- | ----------------------------------------- |
| `type`         | `'loading' \| 'zero' \| 'empty' \| 'error'` | `'empty'`              | Why there is nothing to show              |
| `size`         | `'full' \| 'card'`                          | `'full'`               | Page body or card size                    |
| `title`        | `ReactNode`                                 | Figma wording per type | Heading text                              |
| `description`  | `ReactNode`                                 | Figma wording per type | Supporting text                           |
| `illustration` | `ReactNode`                                 | none                   | Picture slot                              |
| `action`       | `ReactNode`                                 | none                   | Next step, usually a `Button`             |
| `headingLevel` | `2 \| 3 \| 4`                               | `2`                    | Title level                               |
| rest           | `ComponentProps<'section'>`                 |                        | Passed to the section; `className` merged |

## Open questions

- The pictures are the Figma ones, taken from the design file: zero, empty and error are one looping video each; loading is a still window and clock with a three-dot video laid over the screen (turned -28.2 degrees, multiply blend). They sit in a 500 x 360 box (361 x 260 in `card`), placed with Figma's percentages, at 75% opacity. The Figma export tool returns only stills for these, so the videos were read from the local .fig file. They are 0.9 to 2.5 MB each (about 7.7 MB with the still); the designer may want smaller or SVG/Lottie versions. They are muted, looping and paused when the user prefers reduced motion. The videos have a white background (blended away with multiply on three of them) and no transparency.
- Figma's page text recommends skeletons or spinners for loading; the drawn loading state is an illustration plus a "Stop Loading" button. Only the drawn version is built.
- Figma's title is a "Display/Small" style on `full` but "Heading/H1" on `card`; the sizes above follow the drawn values.
- The error title uses brand red; the semantic danger text token (`--text-danger`) is a darker red. Contrast of #de2028 on #f7f8f9 should be checked by the designer.
- The Figma button shows a chevron on both sides of the label; the story reproduces it with `leftIcon` and `rightIcon`.
- The three-line wording in Figma has a forced line break after the first sentence; here the text wraps naturally.
- No dark theme, no compact (inline) size, and no variant without an action are drawn.
- The "Screen samples" section places these states inside the app shell (with and without a right-hand panel); they are uses of this component, not separate components.
