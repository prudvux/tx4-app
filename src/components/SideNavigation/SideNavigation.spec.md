# SideNavigation (Left Navigation)

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=289-8947 (read 2026-12-18)

Built as atoms first, then assembled:

| Figma component                                 | Code                            |
| ----------------------------------------------- | ------------------------------- |
| Side Navigation - Level 01 (list items)         | `SideNavigationItem`            |
| Side Navigation (State=List Item Open)          | `SideNavigationItem` + children |
| Side Navigation - Level 02 (list items)         | `SideNavigationSubItem`         |
| Side Navigation - Level 01 (Expanded/Collapsed) | `SideNavigationToggle`          |
| Side Navigation - Level 01 (with Slot)          | `SideNavigation`                |

## Purpose and usage

Vertical sidebar giving persistent access to the main application sections while showing the current location. Use as the primary navigation of multi-section applications. Do not use on phones with very little width (use a hamburger drawer). Expanded shows icon and label; collapsed shows icons only and keeps the active indicator.

## Anatomy

- Navigation: canvas background, padding 24 top and bottom, gap 8.
- Slot (gap 4): the level 1 items.
- Level 1 item: 4px indicator on the left, 72px icon cell (32px icon), label (H2, 20px), chevron (24px) when it has children.
- Level 2 list: sub items under an open level 1 item, each with a tree connector (vertical line, short horizontal line), label (H3, 18px).
- Toggle (Collapse / Expand) at the bottom, outside the slot.

## Variants

| Property                   | Values                                         | Default  |
| -------------------------- | ---------------------------------------------- | -------- |
| `SideNavigation` collapsed | expanded (340px), collapsed (76px)             | expanded |
| Level 1 state              | default, hover, selected (pressed)             | default  |
| Level 2 location           | middle, end (last: connector stops at the row) | middle   |
| Level 2 state              | default, hover, selected                       | default  |
| Level 1 open               | closed, list item open                         | closed   |

## Sizes

| Part              | Height             | Width    | Padding  | Gap | Radius (right side)     | Text           | Icon            |
| ----------------- | ------------------ | -------- | -------- | --- | ----------------------- | -------------- | --------------- |
| Level 1 expanded  | 72                 | 340      | right 16 | 16  | `--radius-xlarge` (12)  | H2 20 semibold | 32 + chevron 24 |
| Level 1 collapsed | 72                 | 76       | 0        | 0   | `--radius-xxlarge` (16) | none           | 32              |
| Level 2           | 60 (4 spacer + 56) | 340      | right 16 | 0   | `--radius-xxlarge` (16) | H3 18 semibold | none            |
| Toggle            | 72                 | 340 / 76 | right 16 | 16  | `--radius-xlarge`       | H2 20 semibold | 32              |

## Colours by variant and state

| Part      | State           | Background                     | Text                        | Indicator (left 4px) |
| --------- | --------------- | ------------------------------ | --------------------------- | -------------------- |
| Level 1   | default         | `--surface-navigation-default` | `--text-navigation-default` | same as background   |
| Level 1   | hover           | `--surface-navigation-hovered` | `--text-navigation-default` | `--border-pressed`   |
| Level 1   | selected / open | `--surface-navigation-pressed` | `--text-navigation-default` | `--border-pressed`   |
| Level 2   | default         | `--surface-navigation-default` | `--text-navigation-hovered` | none                 |
| Level 2   | hover           | `--surface-navigation-hovered` | `--text-navigation-hovered` | none                 |
| Level 2   | selected        | `--surface-navigation-pressed` | `--text-navigation-pressed` | none                 |
| Connector | all             | `--border-light`, 1px          |                             |                      |
| Container |                 | `--surface-canvas`             |                             |                      |

## Behaviour and accessibility

- `<nav aria-label>` containing lists. Items are links when `href` is given, otherwise buttons. Selected item has `aria-current="page"`.
- Item with children is a button with `aria-expanded` and `aria-controls`; click toggles the level 2 list. An open item takes the pressed look (as in the design).
- Collapsed: labels are visually hidden but remain the accessible name; a native `title` shows the label on hover. Clicking an item with children expands the navigation and opens it.
- Toggle button names itself "Collapse"/"Expand navigation"; `aria-expanded` reflects state. Focus ring uses the global focus outline.
- Tab order follows the list; the slot scrolls when items exceed the height.
- Transitions: none (design silent). Keep any added transition 200-300ms and honour `prefers-reduced-motion`.

## Component API

`SideNavigation`: `collapsed?`, `defaultCollapsed?`, `onCollapsedChange?`, `label` (nav name, default "Main"), `toggleLabels?`, children; native `nav` props.

`SideNavigationItem`: `icon: IconName`, `label`, `selected?`, `open?`, `defaultOpen?`, `onOpenChange?`, `href?`, children (sub items); native props.

`SideNavigationSubItem`: `label`, `selected?`, `last?`, `href?`; native props.

`SideNavigationToggle`: `collapsed`, native button props.

## Open questions

- Level 1 text stays dark when selected (Figma), level 2 turns teal. Kept as drawn.
- Chevron points down when closed and up when open (Figma draws down in both; changed on request).
- Hover border on level 1 is drawn but its purpose (indicator on hover) is not documented. Kept.
- Level 2 connector x position inferred (under the icon centre, 40px).
- Documentation mentions tooltips and mobile drawer, no visuals: native `title` used, no drawer.
- Toggle colours/hover not drawn; reused level 1 states.
- Overview says min expanded width 240px; the component is drawn at 340px.
- Tree connector has no end cap at the last row beyond a half-height line.

## Gap analysis

| Requirement                                  | Status  | Note                                                                                  |
| -------------------------------------------- | ------- | ------------------------------------------------------------------------------------- |
| Expanded 340px and collapsed 76px            | Done    | `collapsed`/`defaultCollapsed`                                                        |
| Level 1 default/hover/selected               | Done    | CSS pseudo-classes, `selected` prop                                                   |
| Level 1 list item open with level 2 list     | Done    | `aria-expanded`, pressed look when open                                               |
| Level 2 middle/end, tree connector           | Partial | `last`; connector x position inferred                                                 |
| Level 2 states                               | Done    | hover and selected                                                                    |
| Toggle Collapse / Expand                     | Done    | Figma panel icons drawn inline (not in icon set)                                      |
| Tokens                                       | Done    | no hard-coded colours; connector, 4px indicator and 72/60px sizes are from the design |
| Accessible names, `aria-current`, focus ring | Done    | collapsed labels kept as `aria-label`                                                 |
| Tooltips when collapsed                      | Partial | native `title` only                                                                   |
| Mobile drawer, animation                     | Missing | not designed                                                                          |
| Visual check                                 | Done    | story compared with Figma screenshot in headless Edge                                 |
