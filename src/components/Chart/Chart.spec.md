# Chart

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=302-9777 (read 2026-12-18)

Component set `Charts` (2008:66557), properties `Type` (Bar Chart, Horizontal Bar Chart, Line Chart, Polar Area Chart, Bubble Chart) and `Size` (M, L, XL). The shared container and `Type=Bar Chart` were built first, then `Type=Horizontal Bar Chart`, then `Type=Line Chart`, then `Type=Polar Area Chart` then `Type=Bubble Chart` (this version). All five types are built.

## Purpose and usage

Chart components show data visually: bar, horizontal bar, line, polar area and bubble charts. Every chart has the same container: title and subtitle, an optional action button, the plot, and a legend below.

Sizes (design):

| Size | Use                              |
| ---- | -------------------------------- |
| XL   | Detailed analysis and reporting  |
| L    | Standard dashboard views         |
| M    | Compact cards and summary panels |

Guidelines from the page:

- Use consistent colour mapping; the same series keeps its colour in all sizes.
- Show the legend below the chart by default.
- Keep labels concise and descriptive.
- Charts do not draw their own Loading, Error, Empty or Zero states. The design system's state components are shown in the chart's content area instead. Keep the container, title and supporting context; fill the available plot space; use the same state component for every chart type. Do not make chart-specific loading indicators, error messages or empty experiences.

## Anatomy

1. Top bar: title and subtitle (left), icon-only tertiary button with a chevron (right, optional).
2. Plot: value labels on the left, grid, bars, category labels below.
3. Legend: one entry per series (swatch and name), centred below.

## Variants

| Property | Values                                                          | Default | Built now                                     |
| -------- | --------------------------------------------------------------- | ------- | --------------------------------------------- |
| type     | `bar` \| `horizontal-bar` \| `line` \| `polar-area` \| `bubble` | `bar`   | bar, horizontal bar, line, polar area, bubble |
| size     | `m` \| `l` \| `xl`                                              | `l`     | all                                           |
| state    | `ready` \| `loading` \| `error` \| `empty` \| `zero`            | `ready` | all                                           |

`state` is not a Figma variant; it follows the page's rule that charts show the state components.

## Sizes

| Size | Card (w x h) | Padding                | Gap  | Title         | Subtitle    | Button / icon | Axis text     | Legend swatch / text             |
| ---- | ------------ | ---------------------- | ---- | ------------- | ----------- | ------------- | ------------- | -------------------------------- |
| M    | 580 x 369    | 16px (`--spacing-200`) | 24px | 18px semibold | 16px / 20px | 40px / 16px   | 14px regular  | 15 x 15, 14px regular, gap 8px   |
| L    | 912 x 580    | 24px (`--spacing-300`) | 24px | 20px semibold | 16px / 20px | 48px / 24px   | 14px semibold | 50 x 20, 14px semibold, gap 14px |
| XL   | 1508 x 960   | 40px (`--spacing-500`) | 40px | 32px semibold | 18px / 28px | 56px / 32px   | 18px semibold | 70 x 30, 18px semibold, gap 14px |

Common: legend entries 40px apart (`--spacing-500`), value-label column 42px wide, title and subtitle 4px apart (8px in L), title in capitals-first style (`text-transform: capitalize`). Bars are 42px wide with 6px between a pair in a 120px group (size L).

## Colours by variant and state

| Part                                | Colour                                                                                                                                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Card background                     | `--card-surface-default` (white)                                                                                                                                                                 |
| Title                               | `--card-text-heading`                                                                                                                                                                            |
| Subtitle                            | `--card-text-sub-heading`                                                                                                                                                                        |
| Grid lines                          | `--colour-neutral-300` (#c8ccd0)                                                                                                                                                                 |
| Axis labels                         | #474747 ("text/grey"; no token)                                                                                                                                                                  |
| Legend text                         | `--text-default-body` (#3d4043)                                                                                                                                                                  |
| Series 1 (bar)                      | `--colour-fuchsia-300` (#f0abfc)                                                                                                                                                                 |
| Series 2 (bar)                      | `--colour-blue-400` (#60a5fa)                                                                                                                                                                    |
| Series 3 and later (bar)            | not designed; assumed `--colour-green-400`, `--colour-orange-400`, `--colour-red-400`                                                                                                            |
| Series 1 (horizontal bar)           | `--colour-orange-300` (#fdba74)                                                                                                                                                                  |
| Series 2 (horizontal bar)           | `--colour-green-300` (#86efac)                                                                                                                                                                   |
| Series 3 and later (horizontal bar) | not designed; assumed `--colour-blue-300`, `--colour-fuchsia-300`, `--colour-red-300`                                                                                                            |
| Series 1 (line)                     | `--colour-red-400` (#f87171)                                                                                                                                                                     |
| Series 2 (line)                     | `--colour-blue-400` (#60a5fa)                                                                                                                                                                    |
| Series 3 and later (line)           | not designed; assumed `--colour-green-400`, `--colour-orange-400`, `--colour-fuchsia-400`                                                                                                        |
| Slices 1 to 6 (polar area)          | `--colour-red-200`, `--colour-orange-200`, `--colour-emerald-300`, `--colour-cyan-200`, `--colour-blue-200`, `--colour-purple-300` (the design's legend and slices; slice 7 on repeats the list) |
| Rings (polar area)                  | `--colour-neutral-300`                                                                                                                                                                           |
| Bubbles, series 1 and 2 (bubble)    | `--colour-green-300`, `--colour-blue-300` at 85% opacity; legend swatches `--colour-green-300`, `--colour-blue-200` (as designed)                                                                |
| Series 3 and later (bubble)         | not designed; assumed `--colour-orange-300`, `--colour-purple-400` (swatch a step lighter)                                                                                                       |
| Grid (bubble)                       | `--colour-neutral-300`, horizontal and vertical lines                                                                                                                                            |
| Tooltip                             | not designed; `--colour-neutral-800` with `--colour-neutral-50` text                                                                                                                             |

## Behaviour and accessibility

- Drawn with Chart.js (the chosen approach). Only the parts the chart types need are loaded, so the bundle stays smaller.
- The canvas is `role="img"` named by title and subtitle, and holds the same numbers as a table for assistive technology.
- Hover shows a tooltip with the series name and value (not in the design).
- Non-`ready` states show `EmptyState` (card size) in the plot area; the legend is hidden. `loading` sets `aria-busy`. Size M hides the picture because it does not fit.
- The action button is shown only with `onAction`, is named "Open <title>" (or `actionLabel`) and has a visible focus ring from Button.
- No animation (reduced motion needs no special case).
- The width is the design's, limited to the container (`max-width: 100%`); the height is fixed per size.
- Long titles and subtitles are cut with an ellipsis.

## Component API

| Prop            | Type                                   | Default              | Description                                                                      |
| --------------- | -------------------------------------- | -------------------- | -------------------------------------------------------------------------------- |
| type            | `'bar'`                                | `'bar'`              | Chart type                                                                       |
| size            | `'m' \| 'l' \| 'xl'`                   | `'l'`                | Card size                                                                        |
| title           | `string`                               | -                    | Headline (required)                                                              |
| subtitle        | `string`                               | -                    | Line under the title                                                             |
| headingLevel    | `2 \| 3 \| 4`                          | `3`                  | Heading element of the title                                                     |
| labels          | `string[]`                             | -                    | Names of the groups (for example months)                                         |
| datasets        | `{ label, data: number[], colour? }[]` | -                    | Series; `colour` is any CSS colour or `var(--token)`                             |
| yAxis           | `{ min?, max?, step? }`                | auto                 | Value axis (for polar area, the radius: 0 to 20 in steps of 2 in the design)     |
| xAxis           | `{ min?, max?, step? }`                | auto                 | Bubble only: the horizontal axis (-1,000 to 1,000 in steps of 200 in the design) |
| sliceColours    | `string[]`                             | palette above        | Polar area only: the colour of each slice, in the order of `labels`              |
| formatValue     | `(n: number) => string`                | thousands separators | Axis and tooltip numbers                                                         |
| state           | `ChartState`                           | `'ready'`            | See Variants                                                                     |
| stateContent    | `ReactNode`                            | state component      | Replaces the state component                                                     |
| onAction        | `() => void`                           | -                    | Shows the chevron button                                                         |
| actionLabel     | `string`                               | `Open <title>`       | Name of that button                                                              |
| className, rest | `ComponentProps<'figure'>`             | -                    | Passed to the figure; `ref` is forwarded to it                                   |

## Open questions

- Bubble: data is `datasets[].points` as `{ x, y, r }`, with `r` the radius in px at size L (scaled 0.65 in M and 1.65 in XL, my assumption). `labels` is not used. The design gives no rule from data to size; it shows radii of about 5 to 35px.
- Bubble: the bubbles are darker than their legend swatches in the design (blue-300 against blue-200). I kept that. Overlapping bubbles are see-through (85%); the design gives no opacity.
- Bubble: M labels x every 400 (-800 to 800) and y every 100, as designed; bubbles on the edge overhang the grid.
- Bubble: XL is not designed in detail and follows the other types' XL sizes.
- Polar area: it shows one set of values. `labels` name the slices, the first dataset gives their values, and the legend has one entry per slice (not per dataset). The design calls the slices "Dataset 1" to "Dataset 6".
- Polar area: slices have equal angles, start at the top and run clockwise; the radius shows the value. The design shows no data-dependent angles.
- Polar area: legend swatches are 30 x 20 in L (50 x 20 in the other charts). The XL swatch (42 x 30) follows the same ratio and is assumed. M's legend wraps to two rows, as designed.
- Polar area: the design shows ring numbers 2 to 20 in L but only 4, 8, 12, 16, 20 in M (the others are hidden layers). Ring numbers are drawn over the slices; the design has no 0.
- Polar area: the legend colours are the pale design tokens, so on a white card the slices have low contrast with it; there are no outlines in the design.
- Line chart: dots are 13px in L and 7px in M (design). The line width (2, 3, 4px) and the XL dot (20px) are not given and follow the same steps; please confirm.
- Line chart: the value axis in the design runs from -1,000 to 1,000 in steps of 200 and is written "1,000" at the top but "-1000" at the bottom, without the comma. All numbers use one format here. The value column is 52px, not 42px, so "-1,000" fits.
- Line chart, size M: the design shows only every other value label (the rest are hidden layers); M thins its labels out the same way, which is automatic and may differ in a few cases.
- Line chart: straight lines between points (no smoothing), as drawn. Dots and lines share the series colour.
- Horizontal bar: the design's legend swatch for series 1 is `--colour-orange-200` (#fed7aa), lighter than its bars (`--colour-orange-300`). The page says the series keeps one colour, so the swatch uses the bar colour.
- Horizontal bar, size M: the design shows the vertical chart's numbers (1,000 to 0) down the side, one "Jul" label and only five value labels at the bottom. It looks unfinished, so M is built like L, with a 70px name column.
- Horizontal bar: the design's name column is 60px (L) and 80px (XL), narrower than "February"; it is 70px and 92px here. The design centres the names; they are right-aligned against the bars.
- Horizontal bar: the value axis in the design runs from -1,000 to 1,000 in steps of 200; the data can be negative (bars grow left). Pass `yAxis` for that range.

- Series colours after the second, the tooltip, hover and focus on bars are not designed; the choices above are assumptions.
- The design's bars partly overlap in February (a translucent pink/blue pair, #fed0ee and #d0e8ff at 70%). It looks like a drawing leftover, so it is not built.
- A chart type is chosen with `type`; the other four are still to build.
- The state component's picture does not fit size M; it is hidden there. Please confirm.
- The design draws M axis text regular but L and XL semibold. Kept as designed.
- The design's axis labels are #474747 with no token.
- Fixed pixel sizes are used (as designed). Whether charts should stretch to any container is not specified.
- Keyboard access to single values (arrow keys across bars) is not built; the data table fallback covers screen readers only.

## Gap analysis

| Requirement                                                   | Status  | Note                                                                                    |
| ------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------- |
| Bar chart, sizes M, L, XL                                     | Done    | Compared with the design in the browser (L and M); XL not viewed                        |
| Container: title, subtitle, action, legend                    | Done    | Legend and axis text sizes per size                                                     |
| Colours: fuchsia-300 and blue-400 series, grid, text          | Done    | Grey #474747 hard-coded                                                                 |
| Value axis 0 to 1,000 in steps of 100                         | Done    | Through `yAxis`; the default is automatic                                               |
| Bars 42px wide, 6px apart                                     | Partly  | Set as shares of the group width, so they scale with the card                           |
| States use the design system components                       | Done    | M hides the picture                                                                     |
| Line, polar area, bubble                                      | Missing | Built next, one by one                                                                  |
| Overlapping bar pair in February                              | Differs | Treated as a drawing leftover                                                           |
| Tooltip, hover, keyboard on bars                              | Missing | Not designed; tooltip added, keyboard not                                               |
| Accessible name and data table                                | Done    | Not in the design                                                                       |
| Horizontal bar chart, sizes M, L, XL                          | Done    | L compared with the design in the browser; XL and M not. M differs (see open questions) |
| Horizontal: negative values grow left of zero, grid both ways | Done    |                                                                                         |
| Horizontal: legend swatch colour                              | Differs | Uses the bar colour, not the lighter design swatch                                      |
| Line chart, sizes M, L, XL                                    | Done    | L and M compared in the browser; XL not. Line width and XL dot are assumed              |
| Line: grid lines through the points, axis below zero          | Done    |                                                                                         |
| Line: tooltip shows every series at the point                 | Missing | Not designed; added                                                                     |
| Polar area chart, sizes M, L, XL                              | Done    | L and M compared in the browser; XL not                                                 |
| Polar: slice colours, rings 0 to 20 in steps of 2             | Done    |                                                                                         |
| Polar: legend per slice, two rows in M                        | Done    |                                                                                         |
| Polar: no value column or bottom labels                       | Done    | Design hides them                                                                       |
| Bubble chart, sizes M, L, XL                                  | Done    | L and M compared in the browser; XL not                                                 |
| Bubble: both grids, x -1,000 to 1,000, y 0 to 1,000           | Done    |                                                                                         |
| Bubble: two series, legend per series                         | Done    | Colours as designed                                                                     |
| Bubble: size from data, edge bubbles overhang                 | Done    | Size rule assumed                                                                       |

## Added for the machine overview

`actionIcon` changes the header action's icon (default chevron right), and `legendTitle` puts a heading over the legend.
