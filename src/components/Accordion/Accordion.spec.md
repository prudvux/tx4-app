# Accordion

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-5090> (read 2026-12-17)

## Purpose and usage

A header that shows or hides more content below it. Whether it stays open is for the page or
a containing group to decide.

## Anatomy

Header (title, optional subheading, chevron), content panel.

## Variants

| Property       | Values                             | Default |
| -------------- | ---------------------------------- | ------- |
| State          | Default, Hover, Selected, Disabled | Default |
| showSubheading | true, false                        | true    |

Hover is a CSS state, Selected is the open state, Disabled is a prop.

## Sizes

One size. It fills its container (drawn 577 wide).

| Part    | Height                 | Padding                             | Gap | Radius           | Text style                                             | Icon size |
| ------- | ---------------------- | ----------------------------------- | --- | ---------------- | ------------------------------------------------------ | --------- |
| Header  | 76 (44 without text 2) | `--spacing-200`                     | 4   | `--radius-large` | title 16 semi-bold, subheading 14 semi-bold, 0.5 apart | 24        |
| Content | fits text              | 8 16 16, 1px side and bottom border |     | bottom only      | 16 regular                                             |           |

## Colours by variant and state

| State    | Header background                            | Title                  | Subheading             | Chevron                |
| -------- | -------------------------------------------- | ---------------------- | ---------------------- | ---------------------- |
| Default  | `--button-secondary-background-on-workspace` | `--colour-neutral-700` | `--colour-neutral-600` | `--colour-neutral-800` |
| Hover    | `--colour-neutral-100`                       | `--colour-neutral-800` | `--colour-neutral-600` | `--colour-neutral-800` |
| Selected | `--colour-neutral-100`                       | `--colour-neutral-800` | `--colour-neutral-600` | `--colour-neutral-800` |
| Disabled | `--card-surface-disabled`                    | `--colour-neutral-500` | `--colour-neutral-500` | `--colour-neutral-500` |

Content: `--button-secondary-background-on-workspace`, text `--card-text-body`, border
`--card-border-default`.

## Behaviour and accessibility

A button inside a heading, with `aria-expanded` and `aria-controls`; the content is a region
named by the title. Click, Enter or Space toggles. The subheading describes the button. Closed
content stays mounted but hidden. Disabled uses the native attribute and is always closed.
Long text wraps.

## Component API

| Prop           | Type                      | Default | Description           |
| -------------- | ------------------------- | ------- | --------------------- |
| `header`       | `ReactNode`               |         | Title                 |
| `subheading`   | `ReactNode`               |         | Optional second line  |
| `children`     | `ReactNode`               |         | Content               |
| `open`         | `boolean`                 |         | Controlled open state |
| `defaultOpen`  | `boolean`                 | `false` | Starting state        |
| `onOpenChange` | `(open: boolean) => void` |         | Called on toggle      |
| `headingLevel` | 2 to 6                    | `3`     | Heading level         |
| `disabled`     | `boolean`                 | `false` | Figma Disabled        |

## Open questions

1. Focus is not designed. Assumed: a 2px inset ring, as on Tabs.
2. A group of accordions (spacing, one open at a time) is not designed, so none is built.
3. Opening animation is not designed; none is used.
4. The closed header is white with no border, so on a white page only the chevron shows that
   it can be opened.
5. The subheading has a "capitalize" text setting. Ignored: it would change the caller's text.
6. Figma's showSubheading also hides the content when off. Treated as a slip.

## Gap analysis

| Requirement                                                 | Status  | Note                                                 |
| ----------------------------------------------------------- | ------- | ---------------------------------------------------- |
| Default, Selected, Disabled: colours, sizes, radius, border | Done    | Compared in headless Edge; header 76, content 67     |
| Hover                                                       | Done    | Checked with the style forced on                     |
| Optional subheading                                         | Done    |                                                      |
| Toggle by click; Enter and Space                            | Done    | Keys rely on the native button; not tried by hand    |
| Heading, names, region, disabled                            | Done    | Not tried with a screen reader                       |
| Long text wraps                                             | Done    | Not checked visually                                 |
| Focus ring                                                  | Differs | Not designed; 2px inset ring                         |
| Forced colours                                              | Partial | Border added, not checked in a high-contrast browser |
| Accordion group                                             | Missing | Not designed (question 2)                            |

## Divided variant (added 2026-12-19)

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2244-23070 (`Value Entry` rows in a Detail Drawer, layer `I2244:23070;2008:61529;2244:23048`). It is not a variant of the Accordion component in Figma.

| Part    | Value                                                                 |
| ------- | --------------------------------------------------------------------- |
| Header  | padding 8 / 16, 65px high with its line, gap 16; no fill, no radius   |
| Line    | 1px `--colour-neutral-200` under the title                            |
| Title   | `--font-size-h3` (18) semibold, `--text-default-heading`, capitalised |
| Icon    | 24px chevron down / up in a 48px square                               |
| Content | no padding, box or fill; the fields bring their own rows              |
| Hover   | `--colour-neutral-50` (not designed)                                  |

API: `variant?: 'filled' | 'divided'`, default `filled`. Open, disabled, subheading and keyboard behaviour are unchanged.

Open questions: the design draws a plus icon, replaced by chevrons on the product owner's instruction; #081620 has no token; only the closed row is drawn, so the open, hover, focus and disabled looks are assumed; the field rows (label, control, line) are the caller's content and could become a component of their own.

| Requirement                        | Status | Note                    |
| ---------------------------------- | ------ | ----------------------- |
| Header size, line, title, icon     | Done   | Compared in the browser |
| Chevrons instead of plus           | Done   | As asked                |
| Content with no box under the line | Done   |                         |
