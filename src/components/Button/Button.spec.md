# Button

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=268-2377 (read 2026-12-17)

All 114 variants were summarised from the local export `OneX-Design-System.fig`; focus, icon
colours and samples were checked with the Figma connector.

## Purpose and usage

Starts an action. Usage rules and do's and don'ts are not specified.

## Anatomy

Text button: left icon (optional), text, right icon (optional). Icon only: one icon in a circle.

## Variants

| Property  | Values                                     | Default |
| --------- | ------------------------------------------ | ------- |
| Severity  | Primary, Secondary, Tertiary, Destructive  | Primary |
| State     | Default, Hover, Pressed, Focused, Disabled | Default |
| Size      | Small, Medium, Large                       | Small   |
| Icon Only | False, True                                | False   |

Destructive has no Disabled state.

## Sizes

| Size   | Height (tertiary) | Padding | Gap | Radius            | Text style  | Icon | Icon only (icon) |
| ------ | ----------------- | ------- | --- | ----------------- | ----------- | ---- | ---------------- |
| Small  | 42 (40)           | 16 side | 4   | `--radius-medium` | 16 semibold | 16   | 40 (24)          |
| Medium | 50 (48)           | 16 side | 4   | `--radius-medium` | 18 semibold | 24   | 48 (24)          |
| Large  | 58 (56)           | 16 side | 4   | `--radius-medium` | 20 semibold | 32   | 56 (32)          |

Text buttons are at least 80px wide. Icon-only buttons use `--radius-full`.

## Colours by variant and state

Tokens start `--button-<severity>-` for primary and secondary.

| Variant     | State                   | Background                | Text / icon                                                                 | Border              |
| ----------- | ----------------------- | ------------------------- | --------------------------------------------------------------------------- | ------------------- |
| Primary     | default, hover, pressed | `…-background-*`          | `…-text-text`                                                               | `…-border-*`        |
| Primary     | disabled                | `…-background-disabled`   | text `…-text-disabled`; icon only `--icon-action-disabled-light`            | none                |
| Secondary   | default                 | none                      | `…-text-text`                                                               | `…-border-deafult`  |
| Secondary   | hover, pressed          | `…-background-*`          | `…-text-text`                                                               | `…-border-*`        |
| Secondary   | disabled                | none                      | `…-text-disabled`; icon only `--colour-neutral-300`                         | `…-border-disabled` |
| Tertiary    | default                 | none                      | `--button-tertiary-text-text`; icon only `--button-tertiary-icon-icon-only` | none                |
| Tertiary    | hover, pressed          | secondary's fills         | unchanged                                                                   | none                |
| Tertiary    | disabled                | none                      | as secondary disabled                                                       | none                |
| Destructive | default                 | none                      | text `--text-danger`, icon `--icon-danger`                                  | `--border-danger`   |
| Destructive | hover                   | `--colour-red-50`         | unchanged                                                                   | unchanged           |
| Destructive | pressed                 | `--surface-danger-subtle` | unchanged                                                                   | unchanged           |

Focus, all severities: 1.5px `--border-focus` ring, 3px outside the button.

## Behaviour and accessibility

- A native `<button>`, `type="button"` unless set. Enter and Space work natively.
- Icons are decorative; an icon-only button requires `aria-label` (enforced by the types).
- Long text wraps and the button grows taller.

## Component API

| Prop                    | Type                                                      | Default     | Description                  |
| ----------------------- | --------------------------------------------------------- | ----------- | ---------------------------- |
| `severity`              | `'primary' \| 'secondary' \| 'tertiary' \| 'destructive'` | `'primary'` |                              |
| `size`                  | `'small' \| 'medium' \| 'large'`                          | `'small'`   |                              |
| `children`              | `ReactNode`                                               |             | The text                     |
| `leftIcon`, `rightIcon` | `ReactNode`                                               |             | Resized to fit               |
| `iconOnly`              | `boolean`                                                 | `false`     | With `icon` and `aria-label` |
| `icon`                  | `ReactNode`                                               |             | Icon only                    |

Other `<button>` props and `ref` pass through.

## Open questions

1. **Destructive disabled** is not designed. It is drawn like secondary disabled.
2. **Disabled icon colours** differ between text and icon-only buttons, and are very faint
   (`#c8ccd0` on white). Built as designed.
3. **Tertiary** is 2px shorter than the others, so they do not line up in a row. Built as designed.
4. **Tertiary tokens:** `--button-tertiary-background-hover` is teal 100, but Figma draws the
   secondary hover fill (teal 50). Figma followed.
5. **Loading** is not designed, so there is no loading prop.
6. The secondary border token is spelt `deafult` in Figma.

## Gap analysis

| Requirement                            | Status  | Note                                                                |
| -------------------------------------- | ------- | ------------------------------------------------------------------- |
| Four severities, three sizes           | Done    | Compared with the Figma table                                       |
| Hover, pressed, focus colours and ring | Done    | Forced on a temporary page to compare                               |
| Disabled, including icon colours       | Done    |                                                                     |
| Destructive disabled                   | Done    | Assumed, open question 1                                            |
| Left and right icons, icon only        | Done    |                                                                     |
| Heights and widths                     | Done    | Small text button renders 1px narrower (font measurement)           |
| Accessible name, native behaviour      | Done    | Tests; icon-only name enforced by types                             |
| Loading                                | Missing | Not designed                                                        |
| Vertical centring                      | Differs | The text is raised 1px: Segoe UI draws below the middle of its line |
