# Breadcrumb

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=274-5654 (read 2026-12-17)

## Purpose and usage

Shows where the current page sits and links back up the levels. Usage rules are not specified.

## Anatomy

A trail of items, each a red slash and a level. Long trails replace the middle with "…".
The page shows only these parts ("Atomic components"), not an assembled trail.

## Variants

| Property  | Values                                      | Default  |
| --------- | ------------------------------------------- | -------- |
| Item type | Standard, Current page, Overflow, Separator | Standard |
| Focused   | False, True                                 | False    |

## Sizes

| Part      | Height    | Gap | Radius  | Text style                                |
| --------- | --------- | --- | ------- | ----------------------------------------- |
| Item      | 36        | 8   |         |                                           |
| Level     |           |     |         | `--font-size-body` regular, 260px maximum |
| Current   |           |     |         | `--font-size-body` semibold               |
| Separator |           |     |         | `--font-size-h2` semibold                 |
| Overflow  | 32px icon |     |         |                                           |
| Focus     | 42        |     | about 8 | 1px ring, 3px outside                     |

## Colours by variant and state

| Part      | State   | Colour                                  |
| --------- | ------- | --------------------------------------- |
| Level     | default | `--text-navigation-default`             |
| Level     | hover   | `--text-navigation-hovered` (not drawn) |
| Level     | pressed | `--text-navigation-pressed` (not drawn) |
| Separator |         | `--surface-brand-red`                   |
| Focus     |         | `--actions-border-focus`                |

## Behaviour and accessibility

- `<nav aria-label="Breadcrumb">` with an ordered list. Slashes are hidden from screen readers.
- The last item is the current page: `aria-current="page"`, semibold.
- "…" is a button that shows the hidden levels and moves focus to the first of them.
- Long labels are cut with an ellipsis and keep the full text in `title`. The trail wraps.

## Component API

| Prop               | Type                           | Default                | Description                 |
| ------------------ | ------------------------------ | ---------------------- | --------------------------- |
| `items`            | `{ label, href?, onClick? }[]` |                        | Top level first             |
| `maxItems`         | `number`                       | no limit               | Collapse beyond this        |
| `leadingSeparator` | `boolean`                      | `false`                | Slash before the first item |
| `overflowLabel`    | `string`                       | `'Show hidden levels'` |                             |

Other `<nav>` props and `ref` pass through.

## Open questions

1. **Trail:** not drawn. Spacing between items is assumed to match the 8px within one.
2. **First slash:** every item is drawn with one, but the design has a switch for it. Off for the
   first item by default.
3. **Overflow:** what "…" opens is not designed. It expands the trail in place.
4. **Hover and pressed** are not drawn.
5. **When to collapse** is not specified.

## Gap analysis

| Requirement                              | Status  | Note                                  |
| ---------------------------------------- | ------- | ------------------------------------- |
| Level, current page, overflow, separator | Done    | Compared with the Figma screenshot    |
| Focus ring                               | Done    | Forced on a temporary page to compare |
| Hover and pressed                        | Done    | Assumed; not rendered                 |
| Ellipsis and wrapping                    | Done    | Rendered                              |
| Collapse, reveal and focus               | Done    | Tests                                 |
| Overflow menu                            | Missing | Not designed; expands in place        |
