# Link

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=343-4593 (read 2026-12-17)

Variants were read from the local export `OneX-Design-System.fig` and checked with the Figma
connector; the rules below are from the component's description in Figma.

## Purpose and usage

Navigation to another page, record, report, document or destination. For in-place actions use
Button. Use short, destination-led labels.

## Anatomy

Text, then an icon on external and download links only.

## Variants

| Property | Values                                    | Default          |
| -------- | ----------------------------------------- | ---------------- |
| Size     | Small, Medium, Large                      | Medium (assumed) |
| State    | Standard, Hover, Visited, Disabled, Focus | Standard         |

## Sizes

| Size   | Height               | Padding | Gap | Radius            | Text style                 |
| ------ | -------------------- | ------- | --- | ----------------- | -------------------------- |
| Small  | 27 (44 touch target) | 4 / 8   | 4   | `--radius-medium` | `--font-size-label-small`  |
| Medium | 29                   | 4 / 12  | 4   | `--radius-medium` | `--font-size-label-medium` |
| Large  | 32                   | 4 / 16  | 4   | `--radius-medium` | `--font-size-label-large`  |

## Colours by variant and state

| State            | Background             | Text                            | Border                       |
| ---------------- | ---------------------- | ------------------------------- | ---------------------------- |
| Standard         |                        | `--colour-blue-600`             |                              |
| Hover            | `--colour-neutral-100` | `--colour-blue-700`             |                              |
| Active, current  |                        | `--colour-blue-800` (not drawn) |                              |
| Visited (opt in) |                        | `--colour-purple-800`           |                              |
| Disabled         |                        | `--actions-text-disabled`       |                              |
| Focus            |                        |                                 | 2px `--actions-border-focus` |

There are no link tokens, so the blues and purple come from the colour scales.

## Behaviour and accessibility

- A native `<a>`. Tab moves to it, Enter follows it.
- Underlined in every state.
- Disabled: no `href` or click, out of the tab order, announced as a disabled link.
- External and download links show an icon and add "(external link)" or "(download)" to the name.
- Text wraps; `truncate` keeps one line and puts the full text in `title`.

## Component API

| Prop                             | Type                             | Default    | Description                                  |
| -------------------------------- | -------------------------------- | ---------- | -------------------------------------------- |
| `children`                       | `ReactNode`                      |            | The text                                     |
| `size`                           | `'small' \| 'medium' \| 'large'` | `'medium'` |                                              |
| `disabled`                       | `boolean`                        | `false`    |                                              |
| `external`                       | `boolean`                        | `false`    | Icon and announcement                        |
| `download`                       | native                           |            | Also adds the download icon and announcement |
| `showVisited`                    | `boolean`                        | `false`    |                                              |
| `truncate`                       | `boolean`                        | `false`    |                                              |
| `externalLabel`, `downloadLabel` | `string`                         | English    | For translation                              |

Other `<a>` props and `ref` pass through.

## Open questions

1. **Underline:** the description asks for a persistent underline; no variant draws one. The
   description is followed.
2. **Active and current:** asked for ("a darker OneX colour") but not drawn.
3. **Visited:** drawn, but the description says not to include it by default.
4. **External and download icons:** "the approved OneX icon treatment" is not shown. The icon set's
   external-link and download icons are used, after the text.
5. **Default size** is not stated.

## Gap analysis

| Requirement                                       | Status  | Note                                  |
| ------------------------------------------------- | ------- | ------------------------------------- |
| Three sizes, padding, type, radius                | Done    | Compared with the Figma screenshot    |
| Standard, hover, visited, disabled, focus colours | Done    | Forced on a temporary page to compare |
| Persistent underline                              | Differs | From the description, open question 1 |
| Active and current page                           | Done    | Assumed colour; not drawn             |
| Disabled behaviour                                | Done    | Tests                                 |
| External and download icon and announcement       | Done    |                                       |
| Wrapping and ellipsis                             | Done    | Rendered                              |
| 44px touch target on Small                        | Done    | Invisible; may overlap tight rows     |
