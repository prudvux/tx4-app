# Tabs

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-3178 (read 2026-12-17)

## Purpose and usage

"Tabs organise related content within the current context." (Figma)

## Anatomy

A tab list ("tabs-group") of tabs ("tabs-tab"): optional left icon, label, optional right icon.
A panel per tab is optional; Figma does not draw one.

## Variants

| Property | Values                                                            | Default |
| -------- | ----------------------------------------------------------------- | ------- |
| State    | Idle, Hover, Selected, Disabled (Pressed is described, not drawn) | Idle    |
| Focused  | False, True                                                       | False   |

## Sizes

| Height | Padding                             | Gap | Radius            | Text                       | Icon |
| ------ | ----------------------------------- | --- | ----------------- | -------------------------- | ---- |
| 58     | 0 24 (16 above and below the icons) | 8   | `--radius-xsmall` | `--font-size-h3` semi-bold | 24   |

## Colours by variant and state

| State          | Background                   | Text and icons                  | Bottom line                   |
| -------------- | ---------------------------- | ------------------------------- | ----------------------------- |
| Idle           | none                         | `--text-navigation-default`     | 1 `--actions-border-default`  |
| Hover, Pressed | `--colour-neutral-100`       | `--text-navigation-hovered`     | 1 `--actions-border-hover`    |
| Selected       | none                         | `--text-action-secondary-hover` | 2 `--actions-border-pressed`  |
| Disabled       | `--actions-surface-disabled` | `--actions-text-disabled`       | 1 `--actions-border-disabled` |

Focused: 2px `--actions-border-focus` ring inside the tab, on any state.

## Behaviour and accessibility

From the Figma description:

- Only the selected tab is in the page's tab order.
- Left and Right move focus (wrapping), Home and End go to the ends.
- Selection follows focus; with manual activation, Enter or Space selects.
- Labels are one line, cut off with "…" when tight; the full text is the name and tooltip.
- One row, scrolling sideways; the selected tab is kept in view.
- Disabled tabs can be focused but not selected.

## Component API

| Prop                                     | Type                                                             | Default       | Description    |
| ---------------------------------------- | ---------------------------------------------------------------- | ------------- | -------------- |
| `tabs`                                   | `{ value, label, leftIcon?, rightIcon?, disabled?, content? }[]` |               |                |
| `value`, `defaultValue`, `onValueChange` |                                                                  | first enabled |                |
| `activation`                             | `'automatic' \| 'manual'`                                        | `'automatic'` |                |
| `aria-label` or `aria-labelledby`        | `string`                                                         | required      | Names the list |

Every other `<div>` prop passes through.

## Open questions

1. **Pressed** and **selected + hover** are not drawn. Pressed looks like Hover; a selected tab
   does not change on hover.
2. **Panel** layout is not designed; 16px above and below is assumed.
3. **Label case:** Figma sets "capitalize". Labels are shown as written.
4. **Overflow menu** (offered as an alternative to scrolling) is not designed or built.
5. **Maximum tab width** before cutting off is not specified; 240px is assumed.

## Gap analysis

| Requirement                                          | Status  | Note                                           |
| ---------------------------------------------------- | ------- | ---------------------------------------------- |
| Idle, Selected, Disabled; with and without focus     | Done    | Compared in headless Edge                      |
| Hover                                                | Done    | Compared with the style forced on              |
| Pressed                                              | Partial | Same as Hover (question 1)                     |
| Icons optional, group layout                         | Done    |                                                |
| One tab stop, arrows, Home, End, manual activation   | Done    | Tested; not tried by hand                      |
| Truncation with full name, one row, selected in view | Done    |                                                |
| Label case "capitalize"                              | Differs | Shown as written (question 3)                  |
| Forced colours                                       | Partial | Styled, not checked in a high-contrast browser |
| Overflow menu                                        | Missing | Scrolling is used (question 4)                 |
