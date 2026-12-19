# ContextSwitcher

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2004-30230> (read 2026-12-17)

## Purpose and usage

Moves between products. A grid button opens a panel listing them. No usage rules are written.

## Anatomy

Trigger (grid icon), panel, one row per product: logo, name, description, radio mark.

## Variants

| Property       | Values                  | Default |
| -------------- | ----------------------- | ------- |
| Trigger `Type` | Default, Hover, Pressed | Default |
| Row `State`    | Default, Hover, Pressed | Default |

Pressed is the current product in a row, and the open panel on the trigger.

## Sizes

| Part    | Size                                                        |
| ------- | ----------------------------------------------------------- |
| Trigger | 36 round, icon 20                                           |
| Panel   | 392 x 424; padding 16, gap 8, `--radius-large`              |
| Row     | 360 x 72; padding 12, gap 12, `--radius-medium`; logo 48    |
| Text    | name `--font-size-h3` semi-bold on 24; description 16 on 20 |
| Radio   | 21; chosen with a 10px centre                               |

## Colours by variant and state

| Part    | State   | Colour                                                   |
| ------- | ------- | -------------------------------------------------------- |
| Trigger | hover   | `--surface-navigation-hovered`                           |
| Trigger | pressed | `--surface-navigation-pressed`, squares teal 700         |
| Row     | hover   | `--input-fields-surface-hovered`                         |
| Row     | current | `--colour-teal-100`                                      |
| Name    |         | `--colour-neutral-900`, accent `--surface-brand-red`     |
| Radio   |         | `--border-light`; chosen `--input-fields-border-pressed` |
| Panel   |         | white, `--shadow-workspace`                              |

## Behaviour and accessibility

The button opens a `menu` of `menuitemradio` rows and focus goes to the current one. Arrows,
Home and End move; Enter or a click picks, closes and returns focus. Escape, a press outside and
tabbing away close. Five rows show before the panel scrolls.

## Component API

| Prop                                  | Type                                                      | Default        |
| ------------------------------------- | --------------------------------------------------------- | -------------- |
| `items`                               | `{ id, name, description?, accent?, logo?, disabled? }[]` |                |
| `value`, `defaultValue`               | item id                                                   |                |
| `onChange`                            | `(id)`                                                    |                |
| `open`, `defaultOpen`, `onOpenChange` | boolean                                                   | closed         |
| `align`                               | `start`, `end`                                            | `start`        |
| `label`                               | `string`                                                  | Switch product |

## Open questions

1. Figma capitalises names, giving "TestXpert". Names are shown as written.
2. The red letter has no rule (X, M, N, or none). It is set per item with `accent`.
3. The radio marks have a "Label" in the row component but not in the panel. Left out.
4. Every logo is the same X circle. Each item can pass its own.
5. Where the panel opens, focus, disabled and many products are not designed.
6. The panel is called a "Slot": other content may be intended. Only products are supported.

## Gap analysis

| Requirement             | Status  | Note                                              |
| ----------------------- | ------- | ------------------------------------------------- |
| Trigger states          | Done    | Pressed viewed as the open state; hover not seen  |
| Row states              | Done    |                                                   |
| Panel size and shadow   | Done    |                                                   |
| Name capitalisation     | Differs | See question 1                                    |
| Text vertically centred | Done    | Checked on an enlarged render                     |
| Narrow width            | Done    | Names wrap and the panel scrolls at 340px         |
| Keyboard                | Done    | Covered by tests; not tried by hand               |
| Panel near a page edge  | Partial | `align` chooses the side; it does not flip itself |
| Screen reader, browsers | Missing | Not tested                                        |
