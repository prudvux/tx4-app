# Metric Card

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2008-85387 (read 2026-12-19)

The page holds one component, `Metric Card` (2008:85431), with `Type` = Default, Warning, Critical. Its atomic parts are built with it: `tag` (Success, Warning, Critical, Disable), `Metric`, `Subtitle`, `Headline`, `Chart` and `Footer`. The sample screen (four cards per row, two rows, in the app shell) is usage and not a component. It is assembled from the existing `Card`, `CardFooter` and `Button`, plus two new parts, `MetricTag` and `Sparkline`.

## Purpose and usage

Shows one key number at a glance with its status, its trend and a way to open the full report. Use it in a dashboard grid for a measurement such as machine output or utilisation. Not for a number without context (use LiveValue) or for a full chart (use Chart).

## Anatomy

1. Colour strip (4px, along the top), coloured by `type`.
2. Tag: a status pill with an icon and text, for example "78% since last month" (optional).
3. Icon slot: 32px, a chevron-down as drawn (optional).
4. Headline row: title (H2 20px, semibold, capitalised) and an icon-only open button.
5. Metric: the number (display medium 40px, bold).
6. Subtext (body small 16px).
7. Sparkline chart: 90px high, line, soft area under it, one highlighted point (optional).
8. Footer: metadata (two lines, muted) at the start, "View report" button at the end.

Every part except the strip's colour can be hidden in Figma (`Tag`, `Icon`, `Header`, `Metric`, `Subtext`, `Chart`, `Footer`, `Color Strip` booleans); here a part is hidden by leaving its prop out.

## Variants

| Property | Values                               | Default                                  |
| -------- | ------------------------------------ | ---------------------------------------- |
| type     | default, warning, critical           | `default`                                |
| tagTone  | success, warning, critical, disabled | from `type` (success, warning, critical) |

## Sizes

One size. Width 365px in the design, minimum 240px; here the card fills the width it is given (minimum 240px).

| Part     | Value                                                                            |
| -------- | -------------------------------------------------------------------------------- |
| Card     | radius 12 (`--radius-xlarge`), 1px border, shadow `--shadow-card`                |
| Body     | padding 16 / 12 (`--spacing-200` / `--spacing-150`), gap 12 (`--spacing-150`)    |
| Tag      | padding 4 / 8, gap 4, radius 6 (`--radius-medium`), icon 16, text label small 14 |
| Headline | title `--font-size-h2` semibold; open button 40px, icon 16                       |
| Metric   | `--font-size-display-medium` (40px), bold                                        |
| Subtext  | 16px, line height 20 (`--line-height-small`)                                     |
| Chart    | 90px high; line inset 22px top and 9px bottom; line 2px                          |
| Marker   | dot 10.5px, 2px border; ring 19.25px, 2px border, 20% opacity                    |
| Footer   | padding 12, top border 1px; button small (40px)                                  |

## Colours by variant and state

| Type           | Strip, line, marker                                                    | Tag background                      | Tag text                    | Tag icon (design)    |
| -------------- | ---------------------------------------------------------------------- | ----------------------------------- | --------------------------- | -------------------- |
| default        | `--border-success` / `--icon-success`                                  | `--surface-success-subtle`          | `--text-success`            | angle-up             |
| warning        | `--border-warning` / `--icon-warning`                                  | `--surface-warning-subtle`          | `--text-warning`            | exclamation-triangle |
| critical       | `--border-danger` / `--text-danger` (marker; the line is the same red) | `--surface-danger-subtle`           | `--text-danger`             | angle-up             |
| (tag) disabled | none (grey)                                                            | `--card-surface-disabled` (#ebedef) | `--text-disabled` (#a8abaf) | check                |

| Part            | Token                                                                   |
| --------------- | ----------------------------------------------------------------------- |
| Card surface    | `--card-surface-default`; border `--card-border-default`                |
| Title           | `--card-text-heading`                                                   |
| Metric          | `--text-default-body` (Figma name `--text-default-label`, same #3d4043) |
| Subtext         | `--card-text-body`                                                      |
| Metadata        | `--card-text-meta-data`                                                 |
| Area under line | the line colour, fading from about 20% to 0 downward                    |
| Marker dot fill | `--colour-base-white`                                                   |

Hover, focus and pressed come from the Button.

## Behaviour and accessibility

- The card is an `article`; the headline is a heading (level 3 by default, `headingLevel`).
- The open button and the report button are real buttons. The open button is icon-only and is named `Open <title>`.
- The sparkline is a picture of a trend: it has `role="img"` and a text name (`chartLabel`, default "Trend"); the numbers are given in the label when the caller sets it. The type of card is not carried by colour alone: the tag has an icon and text.
- Long title and subtext are cut with an ellipsis; the tag does not wrap.
- Nothing loads or fetches; the card shows what it is given.

## Component API

| Prop               | Type                                                 | Default        | Description                                    |
| ------------------ | ---------------------------------------------------- | -------------- | ---------------------------------------------- |
| type               | `'default' \| 'warning' \| 'critical'`               | `default`      | Colour of the strip, the line and the marker   |
| title              | string                                               | -              | Headline                                       |
| headingLevel       | `2 \| 3 \| 4`                                        | 3              |                                                |
| value              | ReactNode                                            | -              | The number, with its unit                      |
| subtitle           | ReactNode                                            | -              | Text under the number                          |
| tag                | ReactNode                                            | -              | Text of the tag                                |
| tagTone            | `'success' \| 'warning' \| 'critical' \| 'disabled'` | from `type`    |                                                |
| tagIcon            | ReactNode                                            | by type        | Replaces the tag icon                          |
| icon               | ReactNode                                            | -              | The 32px icon slot                             |
| trend              | `number[]`                                           | -              | Values for the sparkline; leave out to hide it |
| highlightIndex     | number                                               | -              | Point with the marker                          |
| chartLabel         | string                                               | "Trend"        | Name of the sparkline                          |
| onOpen             | `() => void`                                         | -              | Shows the chevron button at the headline       |
| openLabel          | string                                               | `Open <title>` | Name of that button                            |
| metadata           | ReactNode                                            | -              | Footer text                                    |
| action             | `{ label: string; onClick: () => void }`             | -              | Footer button                                  |
| className, ...rest | `ComponentProps<'article'>`                          | -              |                                                |

`MetricTag` (`tone`, `icon`, children) and `Sparkline` (`values`, `tone`, `highlightIndex`, `label`) are also exported.

## Open questions

- `Type=Default` is green, like Success; the design does not say what "default" means for a neutral metric. Assumed green as drawn.
- The tag in the Figma atoms uses a check icon for all four tones; the cards use angle-up (default, critical) and exclamation-triangle (warning). Followed the cards.
- The Disable tag is not used on any card. Offered through `tagTone="disabled"`.
- The chart's data and scale are not designed. The line fills the height from the lowest to the highest value; the design's sample has 10 points with the marker on the 7th.
- Critical's marker colour in Figma is `--text-danger` (#b91c1c) while the others use the icon token; used `--text-danger` for critical, as drawn.
- Tag text is regular weight 14px; the metric and headline are capitalised in the design (`text-transform: capitalize`); kept for the headline, not for the metric.
- The icon slot shows a plain chevron-down; its purpose is not given.

## Gap analysis

| Requirement                                          | Status  | Note                                                             |
| ---------------------------------------------------- | ------- | ---------------------------------------------------------------- |
| Types default, warning, critical                     | Done    | Strip, line, marker and tag follow the type                      |
| Tag tones success, warning, critical, disabled       | Done    | Disabled is only reachable with `tagTone`                        |
| Strip 4px, card radius 12, border, shadow            | Done    | Built on `Card`; strip colour and shadow set in `MetricCard.css` |
| Body padding 16 / 12, gap 12                         | Done    | Overrides Card's 24 / 12 and 8                                   |
| Tag: padding 4 / 8, gap 4, icon 16, label small      | Done    |                                                                  |
| Headline 20px semibold, open button 40px             | Done    | Small icon-only tertiary button                                  |
| Metric 40px bold, subtext 16px                       | Done    | Segoe UI text raised 1px                                         |
| Chart: 90px, line, area, marker with ring            | Done    | Drawn from `trend`; compared in the browser                      |
| Footer: metadata and "View report" with two chevrons | Done    | `CardFooter` and a tertiary small `Button`                       |
| Optional parts (tag, icon, chart, footer, button)    | Done    | By leaving the prop out                                          |
| Heading, buttons named, chart named, tag has an icon | Done    |                                                                  |
| Minimum width 240px                                  | Done    | From `Card`                                                      |
| Check icon in the atoms' tag                         | Differs | Cards use angle-up and triangle; followed the cards              |
| Chart data scale and sample values                   | Partial | Not designed; the sample is read off the picture                 |
| Hover, focus and pressed states of the buttons       | Done    | From `Button`                                                    |
| XL or other sizes                                    | Missing | Not designed                                                     |
