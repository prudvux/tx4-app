# TableFooter

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-5091 (read 2026-12-17), symbol "table-footer"

## Purpose and usage

The bar under a table with paged results. Usage rules are not specified.

## Anatomy

`PageReport` on the left, `Pagination` on the right. See the Pagination spec.

## Variants

| Property | Values | Default |
| -------- | ------ | ------- |
| none     |        |         |

## Sizes

| Height          | Padding | Radius                                       | Line    |
| --------------- | ------- | -------------------------------------------- | ------- |
| 74 (content 58) | 8 16    | `--radius-large`, bottom corners (Figma 7.5) | 1px top |

## Colours by variant and state

| Part       | Token                    |
| ---------- | ------------------------ |
| Background | `--card-surface-default` |
| Top line   | `#e2e8f0` (no token)     |

## Behaviour and accessibility

- Page count is worked out from `totalItems` and `pageSize`.
- When narrow, the pagination moves below the report, on the right.
- After changing the page size, the caller decides which page to show.

## Component API

| Prop                                                               | Type                   | Default | Description     |
| ------------------------------------------------------------------ | ---------------------- | ------- | --------------- |
| `page`, `pageSize`, `totalItems`                                   | `number`               |         |                 |
| `onPageChange`                                                     | `(page) => void`       |         |                 |
| `pageSizeOptions`, `onPageSizeChange`, `pageSizeProps`, `disabled` |                        |         | As `Pagination` |
| `formatReport`                                                     | `(range) => ReactNode` |         | Other wording   |

## Open questions

1. **Line colour** `#e2e8f0` is not a OneX colour.
2. **Figma's slot** allows other content; not offered until a use is designed.
3. Loading, empty and narrow layouts are not designed.

## Gap analysis

| Requirement                                  | Status  | Note                      |
| -------------------------------------------- | ------- | ------------------------- |
| Report left, pagination right, padding, line | Done    | Compared in headless Edge |
| Page count from total and size, empty total  | Done    | Tested                    |
| Narrow widths                                | Done    | Pagination moves below    |
| Figma's content slot                         | Missing | Question 2                |
