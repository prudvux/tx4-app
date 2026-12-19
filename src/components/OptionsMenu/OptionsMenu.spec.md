# OptionsMenu

Source: Figma "For Discussion with Rene" (`jiPtRrHokDe7rUzG5yItVU`), node
`1340:88218` (List Slot), read 2026-12-19.

## Purpose and usage

A short list of commands opened by a button, such as Create New.

## Anatomy

A panel of text rows. The design's rows also hold a hidden checkbox and chevron;
neither is built.

## Sizes and colours

| Part  | Value                                                             |
| ----- | ----------------------------------------------------------------- |
| Panel | 353px, padding `--spacing-150`, gap `--spacing-50`, radius medium |
|       | `--actions-surface-default`, border `--border-light`              |
| Row   | padding `--spacing-100`, radius small, label medium 16px          |
|       | `--actions-text-heading`                                          |

## Behaviour and accessibility

Opens to the right of its button, tops aligned, on the body so nothing clips it.
`menu` with `menuitem` rows; focus goes to the first. Arrows, Home and End move;
Escape, Tab, a choice, a press outside, scrolling or resizing close it.

## Component API

| Prop     | Type                           | Description                 |
| -------- | ------------------------------ | --------------------------- |
| label    | `string`                       | Name of the menu            |
| options  | `{ id, label, disabled? }[]`   | The rows                    |
| onSelect | `(id) => void`                 | A row was chosen            |
| children | `(triggerProps, open) => node` | Draws the button that opens |

## Open questions

- Shadow, hover, pressed, disabled and focus are not designed.
- Only one placement (right, top aligned) is designed or built.

## Gap analysis

| Requirement         | Status  | Note                                      |
| ------------------- | ------- | ----------------------------------------- |
| Panel and rows      | Done    |                                           |
| Right of the button | Done    | 8px gap                                   |
| Shadow              | Differs | `--shadow-level-3-dropdown`, as it floats |
| Hover, pressed      | Differs | The dropdown list's tokens                |
| Keyboard and names  | Done    |                                           |
