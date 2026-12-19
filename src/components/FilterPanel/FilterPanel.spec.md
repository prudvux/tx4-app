# FilterPanel (Advanced filter panel)

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=346-1789 (read 2026-12-18)

The page shows the filter panel as an instance of the Detail Drawer (Size=Small, defined on another page) in two sample screens. Fields (radio group, select, multi-select, checkbox group) are the existing components, placed by the consumer.

## Purpose and usage

Use the advanced filter panel when users combine several filter criteria, work with large data sets, need to review or change several active filters, or when search and quick filters are not enough. Quick filter: one attribute. Filter bar: 3-5 frequent criteria. Advanced panel: complex filtering of various types.

User goals from the page: find, narrow, compare, investigate, monitor, analyse, saved filters.

The panel is reusable: it only provides the frame (header, scrolling body, footer). Which filter fields appear is up to each screen.

## Anatomy

1. Header: optional back arrow (32px), title (H1, 24px) with optional description (body, 18px), optional close (32px). Bottom border.
2. Body (slot): padding 24, gap 24, scrolls with a thin scrollbar (6px thumb).
3. Footer: top border, padding 24, gap 16, actions right-aligned: optional extra action (Tertiary), Clear all (Secondary), Apply (Primary), each min width 140px.

## Variants

| Property | Values             | Default |
| -------- | ------------------ | ------- |
| Size     | small (462px wide) | small   |

Only the small size is drawn.

## Sizes

| Part   | Size               | Padding | Gap | Radius           | Text          |
| ------ | ------------------ | ------- | --- | ---------------- | ------------- |
| Panel  | 462 x container    | none    | 0   | 16 top, 0 bottom | -             |
| Header | full width         | 24      | 16  | -                | H1 / body     |
| Body   | full width, scroll | 24      | 24  | -                | -             |
| Footer | full width         | 24      | 16  | -                | Action medium |

## Colours

| Part            | Token                                                                                |
| --------------- | ------------------------------------------------------------------------------------ |
| Background      | `--drawer-surface-default`                                                           |
| Borders         | `--drawer-border-default`                                                            |
| Title           | `--drawer-text-heading`                                                              |
| Description     | `--drawer-text-sub-heading`                                                          |
| Header icons    | `--drawer-icon-default`                                                              |
| Scrollbar thumb | `--colour-neutral-500` (Figma's "Border/Default" is stale: it is teal in the tokens) |

## Behaviour and accessibility

- A `<section>` named by the title. Back and close are buttons with names ("Back", "Close", changeable).
- Header and footer stay; the body scrolls. Give the panel a height (it fills its parent).
- Tab order: back, close... follows the DOM: back, fields, footer actions; close is in the header after the title.
- Clearing and applying are callbacks; the panel does not hold field values.
- Focus handling when opened as an overlay, Escape to close: not specified (the drawer's open and close behaviour is not on this page).

## Component API

| Prop                        | Type             | Default               | Description                                |
| --------------------------- | ---------------- | --------------------- | ------------------------------------------ |
| `title`                     | ReactNode        | "Filter panel"        | Heading                                    |
| `description`               | ReactNode        | -                     | Line under the title                       |
| `onBack` / `onClose`        | () => void       | -                     | Show the arrow or the close button         |
| `onClear` / `onApply`       | () => void       | -                     | Footer actions                             |
| `clearLabel` / `applyLabel` | string           | "Clear all" / "Apply" | Button text                                |
| `extraAction`               | {label, onClick} | -                     | Tertiary button, for example "Save filter" |
| `backLabel` / `closeLabel`  | string           | "Back" / "Close"      | Accessible names                           |
| `children`                  | ReactNode        | -                     | The filter fields                          |

## Open questions

- The Detail Drawer itself (open/close, overlay, push vs cover) is on another page; the panel here is only its content frame.
- The footer's Tertiary action is labelled "Tertiary" in Figma. Its meaning is not given, so it is an optional `extraAction` (documentation mentions saved filters).
- Figma's field components inside the panel use mixed old styles (Inter, 14px helper text); the project's existing components were used as agreed.
- Scrollbar: drawn as an overlay at the right; a classic scrollbar of the same thumb is used (22px wide track).
- Responsive width, a medium/large size and mobile behaviour are not designed.

## Gap analysis

| Requirement                                 | Status  | Note                                              |
| ------------------------------------------- | ------- | ------------------------------------------------- |
| Header with back, title, description, close | Done    | back and close optional                           |
| Body slot with padding 24, gap 24, scroll   | Done    |                                                   |
| Footer with extra, Clear all, Apply         | Done    | 140px min width                                   |
| Thin scrollbar                              | Partial | takes space beside the content; Figma overlays it |
| Drawer open/close, overlay                  | Missing | not on this page                                  |
| Size variants                               | Missing | only Small drawn                                  |
