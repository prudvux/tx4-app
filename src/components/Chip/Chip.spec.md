# Chip

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=269-4396 (read 2026-12-17)

## Purpose and usage

A compact item that can be removed, such as a chosen value. Usage rules are not specified.

## Anatomy

Icon or round image (optional), label, remove cross (optional).

## Variants

| Property | Values        | Default          |
| -------- | ------------- | ---------------- |
| Size     | Medium, Small | Medium (assumed) |
| Image    | False, True   | False            |
| Focus    | False, True   | False            |

## Sizes

| Size   | Height | Padding | Gap | Radius          | Text                                 | Icon and image |
| ------ | ------ | ------- | --- | --------------- | ------------------------------------ | -------------- |
| Medium | 36     | 6 8     | 8   | `--radius-full` | `--font-size-label-medium` semi-bold | 24             |
| Small  | 27     | 4 8     | 4   | `--radius-full` | `--font-size-label-small` semi-bold  | 16             |

## Colours by variant and state

| Part           | Token                                 |
| -------------- | ------------------------------------- |
| Background     | `--colour-neutral-100`                |
| Label          | `#1e293b` (chip/color, no token)      |
| Icon and cross | `--icon-default`                      |
| Focus ring     | 1px `--actions-border-focus`, 2px out |

## Behaviour and accessibility

- The remove button is the only control; its focus draws the ring round the chip.
- It is named "Remove {label}". Delete and Backspace on it remove too.
- Its target is at least 24px.
- Long labels are cut off with "…"; the full text is the tooltip.
- The caller removes the chip and decides where focus goes next.

## Component API

| Prop          | Type                  | Default    | Description          |
| ------------- | --------------------- | ---------- | -------------------- |
| `children`    | `ReactNode`           |            | The label            |
| `size`        | `'medium' \| 'small'` | `'medium'` |                      |
| `icon`        | `ReactNode`           |            | Ignored with `image` |
| `image`       | `string`              |            | Picture address      |
| `onRemove`    | `() => void`          |            | Adds the cross       |
| `removeLabel` | `string`              |            | Its name             |

Every other `<span>` prop passes through.

## Open questions

1. **Label colour** `#1e293b` is not a OneX colour.
2. **Hover, pressed, disabled and selected** are not designed.
3. **Clickable chips** (other than removing) are not designed.
4. **Multi-select** draws its own, squarer chips; the two could be aligned.

## Gap analysis

| Requirement                                     | Status  | Note                                                                 |
| ----------------------------------------------- | ------- | -------------------------------------------------------------------- |
| Medium and Small: height, padding, gap, text    | Done    | Compared in headless Edge                                            |
| Icon, image, cross                              | Done    | Cross drawn from Figma's lines                                       |
| Focus ring                                      | Done    | Compared with the style forced on                                    |
| Remove by click, Delete, Backspace; button name | Done    | Tested; not tried by hand                                            |
| 24px target, long labels                        | Done    |                                                                      |
| Forced colours                                  | Partial | Border added, not checked in a high-contrast browser                 |
| Hover, disabled, clickable chip                 | Missing | Not designed (questions 2 and 3)                                     |
| Vertical centring                               | Differs | The label is raised 1px: Segoe UI draws below the middle of its line |
