# Divider

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-3419> (read 2026-12-17)

## Purpose and usage

Separates content. It can carry a short label, an icon or one action set into the line.

## Anatomy

Line; optionally content (icon, text, or both, or an action) with a line on each side.

## Variants

| Property         | Values                                          | Default    |
| ---------------- | ----------------------------------------------- | ---------- |
| Style            | Solid, Dotted                                   | Solid      |
| Orientation      | Horizontal, Vertical                            | Horizontal |
| Content position | None, Left, Center, Right (Top, Bottom upright) | None       |
| Content          | Text, Icon + Text, Icon, Action                 |            |

## Sizes

| Part            | Size                                             |
| --------------- | ------------------------------------------------ |
| Margin          | 14 across the line (28 high plain, 55 with text) |
| Line            | 1; dotted: 2 on, 2 off                           |
| Short end piece | 17.5                                             |
| Content         | padding 4 8, icon 16, 14 semi-bold               |

## Colours by variant and state

| Part    | Colour                                                          |
| ------- | --------------------------------------------------------------- |
| Line    | `--colour-neutral-400` (`--border-medium` is darker than drawn) |
| Content | `--text-default-label-dark`; an action keeps its own colours    |

There are no states.

## Behaviour and accessibility

A plain line has `role="separator"` and `aria-orientation`. With content it has no role, since a
separator hides its children from screen readers; the lines are decorative. It is horizontally
as wide as its container. Upright it stretches in a flex row, and needs a height elsewhere.

## Component API

| Prop              | Type                         | Default      | Description               |
| ----------------- | ---------------------------- | ------------ | ------------------------- |
| `orientation`     | `'horizontal' \| 'vertical'` | `horizontal` | Figma Orientation         |
| `lineStyle`       | `'solid' \| 'dotted'`        | `solid`      | Figma Style               |
| `contentPosition` | left, center, right          | `center`     | top and bottom if upright |
| `icon`            | `ReactNode`                  |              | Decorative icon           |
| `children`        | `ReactNode`                  |              | Text or an action         |

## Open questions

1. The line's variable is called Border/Medium but its colour is neutral 400. Built as drawn.
2. Content has a white fill in Figma. Left clear, so it also suits grey surfaces; the line never
   passes behind it.
3. Content padding and gap are 7 in some content variants and 4 8 in the dividers. 8 is used.
4. An icon alone does not name anything; use it for decoration.

## Gap analysis

| Requirement                                    | Status  | Note                                                    |
| ---------------------------------------------- | ------- | ------------------------------------------------------- |
| Solid and dotted, both orientations, positions | Done    | Seen in headless Edge                                   |
| Margin, end piece, content padding, icon, text | Done    |                                                         |
| Content: text, icon and text, icon, action     | Done    |                                                         |
| Text centred on the line                       | Differs | Raised 1px: Segoe UI draws below the middle of its line |
| Content fill                                   | Differs | Clear rather than white (question 2)                    |
| Separator role, content readable               | Done    | Not tried with a screen reader                          |
| Forced colours                                 | Partial | Borders added, not checked in a high-contrast browser   |
