# TimeRange

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2004-23944> (read 2026-12-17)

## Purpose and usage

Fields for a start and end date, time or both, or for a single date or time, each opening the
Date picker or Time picker.

## Anatomy

Label and field per side, an arrow between them, helper and error text, picker below. A field
holds the value, a calendar or clock icon and a clear button.

## Variants

| Property | Values                                            | Default |
| -------- | ------------------------------------------------- | ------- |
| Type     | Date, Time, Date + Time, Single Date, Single Time | Date    |
| State    | Default, Hover, Focus, Error, Disabled, Filled    | Default |

## Sizes

| Part      | Size                                          |
| --------- | --------------------------------------------- |
| Component | 720 wide, gap 6; fields gap 16                |
| Label     | 16 on 20, 4 above the field                   |
| Field     | 40 high, padding 8, gap 10; icon 24, clear 14 |
| Helper    | 14 on 16, gap 2                               |

## Colours by variant and state

| State    | Border                               | Background                       | Text                         |
| -------- | ------------------------------------ | -------------------------------- | ---------------------------- |
| Default  | `--input-fields-border-default`      | `--input-fields-surface-default` | `--text-default-placeholder` |
| Filled   | as default                           | as default                       | `--colour-neutral-800`       |
| Hover    | `--input-fields-border-hovered`      | `--input-fields-surface-hovered` |                              |
| Focus    | `--input-fields-border-pressed`, 2px | default                          |                              |
| Error    | `--border-danger`                    |                                  | label `--text-danger`        |
| Disabled | `--input-fields-border-disabled`     | `--colour-neutral-100`           | `--text-disabled`            |

## Behaviour and accessibility

Each value is a button that opens a dialog and moves focus into it. Confirm, Cancel and Escape
close it and return focus; pressing outside or tabbing away closes it. A date range is chosen in
one calendar and fills both sides; each time is chosen on its own. Clear empties one side. Error
and helper text describe every field. The component does not check that the end follows the
start: pass `error`.

## Component API

| Prop                      | Type                                   | Default    |
| ------------------------- | -------------------------------------- | ---------- |
| `type`                    | five types above, kebab case           | `date`     |
| `value`, `defaultValue`   | `{ start, end }` of `{ date?, time? }` | empty      |
| `onChange`                | `(value)`                              |            |
| `startLabel`, `endLabel`  | `string`                               | Start, End |
| `helperText`, `error`     | `string`                               |            |
| `disabled`                | `boolean`                              | `false`    |
| `min`, `max`, `presets`   | as Date picker                         |            |
| `timeMode`, `timeOptions` | as Time picker                         | dropdown   |

## Open questions

1. Values are picked, not typed. "dd/mm/yy" and "hh:mm:ss" suggest typing may be intended.
2. The Time type's placeholder says "Select Date". "Select Time" is used.
3. The single types are labelled "Start" with "Choose a start and end". Both are props.
4. Single Date is drawn with a range calendar when empty, one month when filled. One month used.
5. Single Time's empty field is 48 high, all others 40. 40 is used.
6. Time popovers are lists, so seconds are always 00. `timeMode="scroll"` allows seconds.
7. Dates read dd/mm/yy while the calendar is in English with US formats.
8. The popover's shadow and position are not designed.

## Gap analysis

| Requirement             | Status  | Note                                                |
| ----------------------- | ------- | --------------------------------------------------- |
| Five types              | Done    |                                                     |
| Default, Filled         | Done    | Seconds sit against the clock, apart from the time  |
| Error, Disabled         | Done    |                                                     |
| Hover, Focus            | Partial | Built; only focus inside an open picker viewed      |
| Date picker, time lists | Done    | Viewed open                                         |
| Placeholders, labels    | Differs | See questions 2 and 3                               |
| Text vertically centred | Done    | Checked on an enlarged render                       |
| Narrow width            | Done    | Fields stack; the stray arrow was removed in review |
| Keyboard                | Partial | Escape and focus return tested; not tried by hand   |
| Typing a value          | Missing | See question 1                                      |
| Screen reader, browsers | Missing | Not tested                                          |
