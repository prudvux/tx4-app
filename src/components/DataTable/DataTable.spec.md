# DataTable

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2008-103112 (table frame 2008:103147), also nodes 2008:94159 and 2008:95036 (same table in a narrower column, next to a filter panel and an analysis workspace); lo-fidelity documentation on page 263:2353 (read 2026-12-18)

## Purpose and usage

A table of records the user scans, sorts, selects and resizes (here: test specimens). It is a frame in the design, not a component set, so every value below was read from the three screens.

- Use it for many records with the same columns. Pair it with `TableFooter` for paging and with `EmptyState` for "no results".
- The page is built from existing parts (filter panel, chips, buttons); only the table is new.

## Anatomy

1. Frame: 1px border, rounded corners, clips its content.
2. Header row (sticky): select-all checkbox, then column headers, each optionally sortable and resizable.
3. Body rows: row checkbox, then cells. The first data cell can carry a colour dot (identifies the record).
4. Resize guide: a teal vertical line through the whole table with a round handle, shown while a column edge is being moved.
5. Footer slot: `TableFooter` ("Showing 15 of 32 …" and pagination).
6. Empty slot: replaces the rows when there are none.

## Variants

| Property      | Values                                    | Default |
| ------------- | ----------------------------------------- | ------- |
| selection     | on (`selectedKeys` given) / off           | off     |
| column sort   | per column: none / ascending / descending | none    |
| column resize | per column: on / off                      | off     |
| row state     | default, selected                         | default |

## Sizes

One size is drawn. Values are Figma's (the design is scaled by 0.9425, so 16 / 20 are nominal).

| Part          | Height      | Padding (v / h)           | Radius                 | Text style                                                                |
| ------------- | ----------- | ------------------------- | ---------------------- | ------------------------------------------------------------------------- |
| Header cell   | 48px        | 4px / 20px (≈ 3.8 / 18.9) | frame `--radius-large` | 16px semibold (`--font-size-label-medium`)                                |
| Body cell     | 48px        | 16px / 20px (≈ 15 / 18.9) |                        | 16px regular, 20px line (`--font-size-body-small`, `--line-height-small`) |
| Checkbox cell | 48px        | 51px wide                 |                        | 22px checkbox                                                             |
| Colour dot    |             |                           | 16px circle            |                                                                           |
| Resize handle | 41px circle | 2px teal border           |                        | 30px icon                                                                 |
| Resize line   |             | 4px wide                  |                        |                                                                           |

Cell gap (dot to number) 16px; label to sort icon about 4–8px.

## Colours by variant and state

| Part                                    | Colour                                                                       |
| --------------------------------------- | ---------------------------------------------------------------------------- |
| Frame border                            | `--border-light`                                                             |
| Header background                       | `--colour-neutral-100`                                                       |
| Header text                             | `--text-default-body` (Figma #334155, no token)                              |
| Sort icon                               | `--text-default-caption` (Figma #64748b, no token)                           |
| Body text                               | `--text-default-body` (Figma #334155)                                        |
| Row divider                             | `--colour-neutral-200` (Figma #e2e8f0, no token; `--border-light` is darker) |
| Selected row                            | `--colour-neutral-50`                                                        |
| Column being resized                    | header `--colour-neutral-200`                                                |
| Resize line, handle border, handle icon | `--border-focus` (teal)                                                      |
| Resize handle fill                      | `--colour-base-white`                                                        |
| Colour dot                              | any colour passed by the caller (Figma uses 300-level swatches)              |

## Behaviour and accessibility

- A real `<table>` with a `<caption>`-equivalent `aria-label`, `<th scope="col">` headers and one `<tr>` per row.
- Select all: header checkbox, indeterminate when some rows are selected. Each row checkbox is named "Select {row label}".
- Sorting: a sortable header is a button; the `<th>` has `aria-sort`. Clicking cycles none → ascending → descending → none and calls `onSortChange`. The table does not sort the rows itself: the caller does (the data may come from a server).
- Resizing: each resizable column has a separator (`role="separator"`, vertical, focusable) on its right edge. Drag with the pointer, or focus it and use Left / Right (10px, Shift 50px). Home / End are not handled. Minimum width 60px. Widths are kept inside the table; `onColumnWidthsChange` reports them.
- The header row stays visible when the body scrolls (give `maxHeight`). Wide tables scroll sideways inside the frame.
- Long cell text is cut with an ellipsis and the full text is the cell's `title`.
- Hover: a subtle row highlight, distinct from selected (docs, state A). The colour is not drawn: `--colour-teal-50` is used.
- Reorder columns (docs, behaviour E): a grip (a small tab with six dots) hangs from the top of a header on hover or focus. Drag it, or focus it and press Left / Right, to move the column. A teal line shows where it will drop; the dragged header turns `--colour-neutral-200`; a polite message says where it went. The table keeps the order (or follows `columnOrder`) and reports it with `onColumnOrderChange`. A column can opt out with `reorderable: false`.
- Tree rows (docs, state C): `getChildRows` turns it on. A row with children has a chevron (in the first column) that points right when closed and down when open. Open rows show their children indented 28px per level, joined by a connecting line. Enter or Space on the chevron toggles it. Several levels work independently. Expanded rows are kept in `expandedKeys` (or `defaultExpandedKeys`), so they stay through sorting and paging when the keys stay the same.
- Detail rows (docs: "move secondary details into an expandable row"): `renderExpandedRow` turns it on. The same chevron opens a full-width row of detail under the row. `hasExpandedRow` limits it to some rows.
- Edit in place (no rule in the design; assumed from the keyboard rules): an editable cell is focusable. Double click, Enter or F2 opens a text field in the cell; Enter or leaving the field saves, Escape cancels and focus returns to the cell. `validate` can refuse a value with a message (the field stays open, `aria-invalid`, message in an alert). The table never stores the value: `onCellEdit(row, key, value)` is called and the caller passes new rows. An unchanged value is not reported.
- Inactive rows (docs, state D): `isRowInactive` mutes the row (50% opacity) and keeps it out of selection, select-all and editing.
- Keyboard: Tab goes to the checkboxes, sort buttons and separators.

## Component API

| Prop                   | Type                                                              | Default | Description                                                                  |
| ---------------------- | ----------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------- |
| `columns`              | `DataTableColumn<Row>[]`                                          |         | `key`, `header`, `render?`, `sortable?`, `resizable?`, `width?`, `minWidth?` |
| `rows`                 | `Row[]`                                                           |         | Records to show                                                              |
| `getRowKey`            | `(row: Row) => string`                                            |         | Stable id per row                                                            |
| `getRowLabel`          | `(row: Row, index: number) => string`                             | "row N" | Names the row's checkbox                                                     |
| `selectedKeys`         | `string[]`                                                        | none    | Turns on the checkbox column                                                 |
| `onSelectedKeysChange` | `(keys: string[]) => void`                                        |         | Selection changed                                                            |
| `sort`                 | `{ key: string; direction: 'ascending' \| 'descending' } \| null` | `null`  | Current sort                                                                 |
| `onSortChange`         | `(sort: … \| null) => void`                                       |         | Sort changed                                                                 |
| `onColumnWidthsChange` | `(widths: Record<string, number>) => void`                        |         | After a column is resized                                                    |
| `footer`               | `ReactNode`                                                       |         | Usually `TableFooter`                                                        |
| `empty`                | `ReactNode`                                                       |         | Shown instead of rows when `rows` is empty                                   |
| `maxHeight`            | `number \| string`                                                |         | Scrolls the rows and keeps the header                                        |
| `aria-label`           | `string`                                                          |         | Names the table (required)                                                   |
| rest                   | `ComponentProps<'div'>`                                           |         | Passed to the frame; `className` merged                                      |

Also exported: `DataTableDot` (`colour`), the 16px dot.

## Open questions

- The drag pill in Figma (52 x 28, white, `--border-medium`, six dots) straddles the top edge of the table. The frame clips its content, so the grip is a slimmer tab hanging from the top edge, shown on hover and focus. The designer should confirm this or say how the pill should look.
- The design drew reordering in one frozen frame (the dragged header grey, the pill above it). The drop line (teal), the live-region message and the arrow-key way are assumptions. Docs say reordering must not affect sticky columns; there are no sticky columns yet.
- The teal line and round handle are drawn once, in the middle of the table, with no label. I treated it as the guide shown while a column edge is moved, and not as a "freeze columns" split. The designer should confirm.
- Edit in place is not described or drawn anywhere. Only text editing is built (no number, date or select editors). The look (teal 2px border, red when refused) and the keys (double click, Enter, F2, Escape) are assumptions.
- Tree rows: the connecting line only joins a child to its own parent; lines for ancestors that still have later siblings are not drawn on deeper levels. Chevron icon (right / down) and the 28px indent are assumptions; the docs call for a chevron and a connecting line but no values.
- Detail rows: the look of the detail area (light grey, 16 / 20px padding) is assumed.
- Only basic text cells are built from the docs' list of cell types (text, number, icon + text, date, chip, avatar, icon, checkbox, link, progress, tag, actions); callers can render any of them through `render`.
- Row actions (kebab menu), keyboard cell navigation (arrow keys, Home / End, Page Up / Down, Ctrl + A) and sticky first column from the docs are not built.
- No hover, focus or disabled row styles are drawn. The header text and body text are slate (#334155) in Figma, a colour that is not in the tokens; the neutral body-text token is used.
- Sorting uses the up-down icon for "not sorted"; the design shows no ascending or descending icon, so the arrow icons are assumed.
- The checkbox in Figma is a 17.5px box in one place and the `Checkbox-box` 22px component in another; the existing Checkbox (regular) is used.
- Column widths in the design differ between the three screens (the same columns are 120–270px wide); widths are caller-set.
- Footer text in Figma is 14px; `TableFooter` already matches it.
- Row selection by clicking the row (not only the checkbox) is not drawn and not built.

## Gap analysis

| Requirement                                           | Status  | Note                                                                                         |
| ----------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------- |
| Frame: border, radius, clipping                       | Done    | `--border-light`, `--radius-large`                                                           |
| Header row 48px, neutral-100, semibold 16px           | Done    | Sticky when `maxHeight` is set                                                               |
| Body rows 48px, divider, 16px text                    | Done    | Divider uses `--colour-neutral-200` (no exact token)                                         |
| Select-all and row checkboxes                         | Done    | Uses `Checkbox`; select-all is indeterminate for some                                        |
| Selected row background                               | Done    | `--colour-neutral-50`                                                                        |
| Colour dot in the first cell                          | Done    | `DataTableDot`                                                                               |
| Sortable headers with icon                            | Partial | Up/down icon for unsorted; ascending and descending icons assumed (not drawn)                |
| Column resize with guide line and round handle        | Partial | Pointer and keyboard; guide shown while resizing. Its meaning in the design is an assumption |
| Column reorder (drag pill, grey header)               | Missing | Not specified beyond one frozen frame                                                        |
| Footer with paging                                    | Done    | `footer` slot, story uses `TableFooter`                                                      |
| Empty state                                           | Done    | `empty` slot, story uses `EmptyState`                                                        |
| Horizontal scroll for wide tables                     | Done    | Scrolls inside the frame                                                                     |
| Hover and focus on rows                               | Differs | Not drawn; none applied. Focus rings are on the controls                                     |
| Slate text colour (#334155) and icon (#64748b)        | Differs | No tokens; neutral body and caption tokens used                                              |
| Table name, `aria-sort`, named checkboxes, separators | Done    |                                                                                              |

## Review against the design docs (round 2)

Added after re-reading the Data Table documentation page (263:2353).

| Requirement                                          | Status  | Note                                                                                                                          |
| ---------------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Header shadow once rows scroll beneath it            | Done    | `.data-table--scrolled`, set from the scroll position                                                                         |
| Optional sticky first column on horizontal scroll    | Done    | `stickyFirstColumn`; also pins the checkbox column; shadow while scrolled sideways                                            |
| Numbers right-aligned                                | Done    | column `align: 'right'` (header and cells)                                                                                    |
| Full text of truncated cells                         | Partial | Native `title`, set only when text is cut and the pointer is a mouse. The Tooltip component is not used because cells clip it |
| Keyboard: arrows, Home/End, Enter, Space, Ctrl/Cmd+A | Done    | One row in the tab order; `onRowActivate` for Enter                                                                           |
| Page Up / Page Down                                  | Done    | Reported through `onPageKey('next' \| 'previous')`; the caller changes page                                                   |
| Tree rows: Right expands, Left collapses             | Done    |                                                                                                                               |
| Select-all keeps selections made on other pages      | Done    | Fixed; it used to drop them                                                                                                   |
| Scroll to top when the page changes                  | Done    | `scrollResetKey`                                                                                                              |
| Resize indicator on hover of the divider             | Done    | Previously drag and focus only                                                                                                |
| Reorder by dragging the header itself                | Done    | Sort and resize controls are excluded; a plain click never reorders                                                           |
| Colour dots not the only cue                         | Done    | `DataTableDot` `label` (visually hidden)                                                                                      |
| Toolbar, search and filters                          | Missing | Page-level; compose with FilterPanel, Search                                                                                  |
| Unit / settings icon on numeric headers              | Missing | Not designed in detail                                                                                                        |
| Row actions menu (kebab)                             | Missing | Needs a Menu component                                                                                                        |
| Live-update row highlight                            | Missing | Not designed in detail                                                                                                        |
| Cross-page selection summary                         | Missing | Selection is caller-controlled, so the caller can show it                                                                     |
