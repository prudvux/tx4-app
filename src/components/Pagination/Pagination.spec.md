# Pagination

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-5091 (read 2026-12-17)

## Purpose and usage

Moving between pages of results. Usage rules are not specified. `TableFooter` is built from
these parts and has its own spec.

## Anatomy

- `Pagination` ("paginator"): first, previous, page numbers and gaps, next, last, and an optional
  rows-per-page field.
- `PageReport` ("Current Page Report"): "Showing 1-10 of 200 results".

## Variants

| Property            | Values                                         | Default  |
| ------------------- | ---------------------------------------------- | -------- |
| Current Page Report | True (`PageReport`), False (`Pagination`)      |          |
| Nav button State    | Standard, Hover, Highlight (current), Disabled | Standard |

## Sizes

| Part         | Size             | Padding | Gap | Radius            | Text                       |
| ------------ | ---------------- | ------- | --- | ----------------- | -------------------------- |
| Container    |                  | 8 16    | 4   | `--radius-medium` |                            |
| Page button  | 35 x 35          |         |     | `--radius-full`   | `--font-size-label-medium` |
| Arrow button | 40 x 40, icon 16 |         |     | `--radius-full`   |                            |
| Page report  | 37 high          | 8 23    |     |                   | `--font-size-label-medium` |

## Colours by variant and state

| State     | Background                       | Text                             | Border                       |
| --------- | -------------------------------- | -------------------------------- | ---------------------------- |
| Standard  | container                        | `--input-fields-text-default`    |                              |
| Hover     | `--input-fields-surface-hovered` | same                             |                              |
| Highlight | `--actions-surface-selected`     | `--input-fields-surface-default` | `--actions-surface-selected` |
| Disabled  | container                        | `--actions-text-disabled`        |                              |

Arrows are the tertiary, small, icon-only `Button`. Focus: 1px `--actions-border-focus`, 2px gap.

## Behaviour and accessibility

- A `nav` named "Pagination"; buttons are named "Page 3", "Next page" and so on.
- The current page has `aria-current="page"`. Arrows are disabled at the ends.
- Shows the first two and last two pages, and the current page with its neighbours.
- The page report is a live `status`.
- Wraps onto more lines when narrow.

## Component API

| Prop                                              | Type                                            | Default | Description         |
| ------------------------------------------------- | ----------------------------------------------- | ------- | ------------------- |
| `page`                                            | `number`                                        |         | From 1              |
| `pageCount`                                       | `number`                                        |         |                     |
| `onPageChange`                                    | `(page) => void`                                |         |                     |
| `pageSize`, `pageSizeOptions`, `onPageSizeChange` |                                                 |         | Rows-per-page field |
| `pageSizeProps`                                   | `leftIcon`, `suffix`, `aria-label`, `className` |         | Extras for it       |
| `disabled`                                        | `boolean`                                       | `false` |                     |

`PageReport`: `page`, `pageSize`, `totalItems`, `format?`.

## Open questions

1. **Rows-per-page field** is drawn with a search icon and the word "Unit", which look like
   unchanged defaults of Input text. Left out; `pageSizeProps` can add them.
2. **Current page** is not shown in the full paginator frame; the nav button's Highlight is used.
3. **Gap rules** (which pages show) are not specified.
4. **Disabled current page** and narrow layouts are not designed.

## Gap analysis

| Requirement                           | Status  | Note                                             |
| ------------------------------------- | ------- | ------------------------------------------------ |
| Paginator layout, arrows, page report | Done    | Compared in headless Edge                        |
| Standard, Highlight, Disabled         | Done    | Compared in headless Edge                        |
| Hover, Focus                          | Done    | Compared with the styles forced on               |
| Names, current page, disabled ends    | Done    | Tested; no screen reader tried                   |
| Rows-per-page field                   | Differs | No search icon or "Unit" (question 1); 88px wide |
| Narrow widths                         | Done    | Wraps                                            |
| Forced colours                        | Partial | Styled, not checked in a high-contrast browser   |
| Focus after an arrow disables itself  | Done    | Moves to the current page; tested                |
