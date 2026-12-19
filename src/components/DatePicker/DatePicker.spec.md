# DatePicker

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2004-23944> (read 2026-12-17)

## Purpose and usage

The calendar panel for choosing a day or a range. The text field that opens it belongs to Time
Range.

## Anatomy

Header (previous, month and year, next), week numbers and days; a second month and preset ranges
for a range; Cancel and Confirm.

## Variants

| Property | Values                       | Default  |
| -------- | ---------------------------- | -------- |
| View     | Calendar, Range, Month, Year | Calendar |

Range is `mode="range"`; Month and Year are reached from the header.

## Sizes

| Part              | Size                                                      |
| ----------------- | --------------------------------------------------------- |
| Panel             | 474 wide, range 722; padding 12, gap 8, `--radius-medium` |
| Arrows            | 34, icon 16                                               |
| Titles            | `--font-size-label-large` on 24, padding 4 8              |
| Weekdays          | 16; row 28                                                |
| Days              | 14, circle 28, row 35; range band 27                      |
| Month, year cells | 16, height 37, three columns, gap 4                       |
| Presets           | padding 4 12, gap 4; 16 semi-bold over 14                 |
| Footer            | buttons 141 x 34                                          |

## Colours by variant and state

| Part                 | Colour                                                    |
| -------------------- | --------------------------------------------------------- |
| Panel                | `--input-fields-surface-default`, border `--border-light` |
| Selected day         | `--actions-surface-selected`, white text                  |
| Range band           | `--colour-teal-50`                                        |
| Hover, current month | `--input-fields-surface-hovered`                          |
| Today                | `--colour-neutral-200`                                    |
| Other month, blocked | `--colour-neutral-400`                                    |

## Behaviour and accessibility

The choice is kept aside until Confirm. Cancel and Escape restore `value`. Days are a `grid`
with one tab stop: arrows move by day and week, Home and End within the week, Page Up and Down by
month, with Shift by year. Month and year lists take arrows too. Escape closes a list first. A
range is two clicks in either order; a third starts again. The two months are always
consecutive, and wrap on narrow screens.

## Component API

| Prop                          | Type                        | Default         |
| ----------------------------- | --------------------------- | --------------- |
| `mode`                        | `'single' \| 'range'`       | `single`        |
| `value`, `defaultValue`       | `Date` or `{ start, end }`  |                 |
| `onConfirm`, `onCancel`       | callbacks                   |                 |
| `presets`                     | `DatePreset[]` (range only) |                 |
| `min`, `max`                  | `Date`                      |                 |
| `defaultMonth`                | `Date`                      | today           |
| `defaultView`                 | calendar, month, year       | `calendar`      |
| `cancelLabel`, `confirmLabel` | `string`                    | Cancel, Confirm |

## Open questions

1. Week numbers in Figma (8 to 12 for September) are not real. Computed: week 1 holds 1 January.
2. The year view skips 2020 and its title spans ten years. Nine consecutive years are shown.
3. Cancel and Confirm have chevrons, which look like placeholders. Left out.
4. Weeks start on Sunday and names are English, as drawn. No locale setting.
5. Today, hover, blocked days and a chosen preset are barely or not designed.
6. The day cell's own component is styled blue; the picker overrides it with teal. Teal is used.
7. Each range calendar has both arrows; they move the two months together.

## Gap analysis

| Requirement             | Status  | Note                                                        |
| ----------------------- | ------- | ----------------------------------------------------------- |
| Calendar view           | Done    | 330px high against 329 in Figma                             |
| Range view, presets     | Done    | Height within a few px; a long label widens its card        |
| Month view              | Done    | Was about 70px too tall; fixed in review                    |
| Year view               | Differs | Nine consecutive years, see question 2                      |
| Week numbers            | Differs | Real numbers; the range band does not extend behind them    |
| Cancel and Confirm      | Differs | No chevrons, see question 3                                 |
| Text vertically centred | Done    | Days, week numbers and titles checked on an enlarged render |
| Hover, focus            | Partial | Forced states viewed for title, arrow and day only          |
| Narrow width            | Done    | At 320px the months stack and the presets wrap              |
| Keyboard                | Done    | Covered by tests; not tried by hand                         |
| Today, disabled days    | Partial | Built, not viewed                                           |
| Screen reader, browsers | Missing | Not tested                                                  |
