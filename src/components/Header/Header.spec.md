# Header

Source: <https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=309-12137> (read 2026-12-18)

## Purpose and usage

The global header: a persistent place for the product's identity, navigation and system
utilities. It tells users where they are, lets them move around, and keeps global functions
in one place on every screen.

Use it when users need to know the product and location, reach global utilities, or move between
areas. Do not use it as a replacement for page navigation or for page-specific actions: keep
global utilities in the header and contextual actions in the page.

## Anatomy

| Part                   | Built with                  |
| ---------------------- | --------------------------- |
| A Menu toggle          | `HeaderMenuToggle` (Type 2) |
| B Organisation logo    | `Logo`                      |
| C Application logo     | `Logo`                      |
| D Breadcrumb           | `Breadcrumb`                |
| E Status indicator     | `StatusIndicator`           |
| F Notification, search | `HeaderIconButton`          |
| G Settings             | `HeaderIconButton`          |
| H Language selector    | `HeaderLanguage`            |
| I Context switcher     | `ContextSwitcher`           |
| J User                 | `HeaderAvatar`              |
| Group separator        | `HeaderDivider`             |

## Variants

| Property | Values         | Default |
| -------- | -------------- | ------- |
| Type     | Type 1, Type 2 | Type 1  |

Type 1: product logo and breadcrumb (no leading slash, 48 apart) at the left; utilities, then a divider and the
organisation logo at the right. Type 2: menu toggle and organisation logo, then the product
logo and breadcrumb; utilities at the right.

## Sizes

| Part          | Size                                                          |
| ------------- | ------------------------------------------------------------- |
| Header        | 84 high, gap 80; padding Type 1 16 48 16 24, Type 2 24        |
| Icon button   | 36 round, icon 32; menu toggle icon 36                        |
| Language      | 36 high, pill, padding 0 8, gap 4; flag 32, code 18 semi-bold |
| User          | 32 round, 16 semi-bold                                        |
| Divider       | 1 wide, 36 high                                               |
| Product logo  | 114 x 18 (Type 1), 83 x 13 (Type 2)                           |
| Organisation  | 133 x 30                                                      |
| Utilities gap | 24; Type 1 start gap 48; Type 2 organisation gap 32           |

## Colours by variant and state

| Part        | State   | Colours                                                                         |
| ----------- | ------- | ------------------------------------------------------------------------------- |
| Header      |         | `--surface-canvas`                                                              |
| Icon button | hover   | `--surface-navigation-hovered`                                                  |
| Icon button | pressed | `--surface-navigation-pressed`, icon `--colour-teal-700`                        |
| Language    | default | border `--border-dark`, text `--colour-neutral-800`                             |
| Language    | hover   | as default, `--surface-navigation-hovered`                                      |
| Language    | pressed | `--surface-navigation-pressed`, border and text `--colour-teal-700`, chevron up |
| User        |         | `--colour-blue-500`, white                                                      |
| Divider     |         | `--border-light`                                                                |

## Behaviour and accessibility

A `header` landmark. Every icon button needs a name (`aria-label`, required by the types). A
button that opens a panel takes `aria-expanded` and shows the pressed look. The breadcrumb takes
the space that is left and shortens first. Tab order follows reading order; focus is visible.
Responsive behaviour, a skip link and badges are not built in; see open questions.

## Component API

| Part               | Prop                     | Description                                 |
| ------------------ | ------------------------ | ------------------------------------------- |
| `Header`           | `type`                   | `type-1` (default) or `type-2`              |
|                    | `brand`, `product`       | Logos; Zwick Roell and testXpert by default |
|                    | `navigation`             | A `HeaderMenuToggle` (Type 2)               |
|                    | `breadcrumb`             | A `Breadcrumb`                              |
|                    | `children`               | Utilities in order                          |
| `HeaderIconButton` | `icon`, `aria-label`     | Icon name, required name                    |
| `HeaderMenuToggle` | `expanded`               | Navigation open                             |
| `HeaderLanguage`   | `code`, `flag`           | "EN", a 32px flag                           |
| `HeaderAvatar`     | `initials`, `aria-label` |                                             |
| `HeaderDivider`    |                          |                                             |

## Open questions

1. Figma's Type 1 and Type 2 order the utilities differently and Type 2 has the context switcher
   at the right. This is left to the caller, who passes them in order.
2. The language selector and the Type 1 context switcher are hidden in the examples, so their
   place is not shown. Built as parts to use where needed.
3. The documentation mentions a badge with a count on notifications and a skip link. Neither is
   drawn. Not built.
4. Small screens: the text says to move navigation into a side panel, but no layout is drawn.
5. The header's testXpert wordmark is a wider cut (114 x 18) than the Logo component's file (89 x 19). The file is used at the drawn height, so it is narrower.
6. The menu toggle and user badge have no hover or focus design. The icon button's is used and a
   ring for the user.
7. The divider takes its colour from a token named for disabled buttons. `--border-light` has
   the same value.
8. Tooltips are advised "where appropriate". Wrap a button in `Tooltip` if wanted.

## Gap analysis

| Requirement                   | Status  | Note                                                        |
| ----------------------------- | ------- | ----------------------------------------------------------- |
| Type 1 and Type 2 layouts     | Done    | Viewed beside the Figma screenshot                          |
| Icon button states            | Done    | Hover, pressed and focus viewed as forced states            |
| Language selector states      | Done    | As above; the chevron turns up when open                    |
| Menu toggle                   | Partial | Both icons built; hover and focus are not designed          |
| User badge                    | Partial | Ring on hover and focus are not designed                    |
| Product wordmark              | Differs | See question 5                                              |
| Text vertically centred       | Done    | Code, initials and breadcrumb checked on an enlarged render |
| Small screens                 | Missing | Not designed; the breadcrumb is cut short when squeezed     |
| Notification badge, skip link | Missing | Not drawn; see question 3                                   |
| Keyboard                      | Partial | Native buttons in reading order; not tried by hand          |
| Screen reader, browsers       | Missing | Not tested                                                  |
