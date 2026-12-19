# Card

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=327-4223 (read 2026-12-18)

Built as parts first (`CardHeader`, `CardToolbar`, `CardTag`, `CardStatus`, `CardImage`, `CardFooter`), then assembled in `Card`. The page also has sample screens and a secondary-content block with overline, numbered list and progress bar; these are content, so they are placed in the card body by the caller.

## Purpose and usage

A self-contained container for machine, method, specimen, report or project information, with actions, shown at a glance. Layout zones: title and subtitle at the top, primary content in the middle, actions at the bottom. Not for a single data field (use text or metadata). Card types in the docs (select, information, navigation and so on) differ only in content and behaviour; the visual shell is the same.

## Anatomy

1. Colour strip (4px, along the top, or the leading edge in horizontal cards), optional.
2. Header: icon (32), title (H2 20), subtitle (label small 14), actions.
3. Toolbar: tags or small controls (optional).
4. Body slot: padding 24 / 12, gap 8; holds image, secondary content, tags, status.
5. Footer: metadata (muted, up to two lines) at the start; actions at the end.
6. Media slot (horizontal directions only): square image beside the content.

## Variants

| Property   | Values                                      | Default  |
| ---------- | ------------------------------------------- | -------- |
| direction  | vertical, left-horizontal, right-horizontal | vertical |
| selected   | boolean                                     | false    |
| dimmed     | boolean                                     | false    |
| colorStrip | boolean                                     | true     |
| Function   | Custom only                                 | -        |

Hover is a CSS state of selectable cards.

## Sizes

| Part    | Size                                          | Padding | Gap | Radius                 | Text                      |
| ------- | --------------------------------------------- | ------- | --- | ---------------------- | ------------------------- |
| Card    | min 240 x 200; drawn 304 wide, horizontal 750 | none    | 0   | `--radius-xlarge` (12) | -                         |
| Header  | full width                                    | 12      | 8   | -                      | H2 20 / label small 14    |
| Toolbar | full width                                    | 8 / 12  | 8   | -                      | -                         |
| Body    | fills                                         | 24 / 12 | 8   | -                      | body                      |
| Footer  | full width                                    | 12      | 8   | -                      | label small 14 (metadata) |
| Tag     | 23 high                                       | 2 / 12  | -   | `--radius-small` (4)   | label small               |
| Status  | 29 high                                       | 4 / 12  | 4   | full                   | label small               |

## Colours

| State    | Background               | Border                  | Other                                      |
| -------- | ------------------------ | ----------------------- | ------------------------------------------ |
| default  | `--card-surface-default` | `--card-border-default` | strip `--card-border-stroke`               |
| hover    | `--card-surface-hover`   | `--card-border-default` |                                            |
| selected | `--card-surface-pressed` | `--card-border-pressed` | shadow 0 5 15 `--colour-neutral-100`       |
| dimmed   | as default               | as default              | strip, header, body, footer at 50% opacity |

Text: title `--card-text-heading`, subtitle `--card-text-sub-heading`, body `--card-text-body` (`--card-text-body-selected` when selected), metadata `--card-text-meta-data`. Tag: `--card-surface-tag`, selected `--card-surface-tag-selected`, text `--card-text-tag`. Status (success): `--surface-success-subtle`, `--border-success`, `--text-success`.

## Behaviour and accessibility

- `<article>`; title is a heading (level 3 by default, `headingLevel`).
- Selectable card (`select`): one real button spans the whole card with `aria-pressed` and a given name. Buttons and links inside keep working and stay above it. The card is not a button itself, so nothing is nested.
- Tab order follows the DOM: select button, header actions, toolbar tags, content, footer actions. The docs' full sequence (title, toolbar, status, ...) is the order the caller places the parts in.
- Visible focus ring around the card when the select button is focused.
- Static status badges are not tab stops.
- Titles, subtitles and metadata are cut with an ellipsis, not removed from the text read aloud.
- Images need `alt` (empty when decorative).
- Dimmed is a look only; it does not disable the card.
- Hover and selection need more than colour for some users: not specified.

## Component API

`Card`: `direction`, `header`, `footer`, `media`, `colorStrip`, `selected`, `dimmed`, `select={{label, onSelect}}`, children, native article props.
`CardHeader`: `title`, `subtitle`, `icon`, `actions`, `headingLevel`.
`CardToolbar`: container. `CardTag`: `selected`, `onClick` (toggle button). `CardStatus`: `tone`, `showDot`. `CardImage`: `alt`, `aspectRatio` (auto, 16:9, 4:3, 3:2, 1:1, 2:3). `CardFooter`: `metadata`, `actions`.

## Open questions

- Only the Custom function is drawn; the docs list card types (select, information, ...) without separate designs.
- Status tones other than success are not drawn; info, warning and danger use the matching subtle tokens.
- Dimmed has no stated meaning (unavailable, filtered out, inactive). It is only a look.
- Selection behaviour (single or multiple choice, toggle off) is the caller's; `aria-pressed` is used.
- Overline, numbered list and progress bar in the secondary-content block use unlisted greys and a hard blue (#3d5cf5): not built as tokens; add when confirmed.
- Hover on cards that are not selectable is not specified; only selectable cards react.
- Horizontal card media is a 252px-wide slot (Figma: square at the sample card height); the width can be set with `--card-media-size`. Other ratios not drawn.
- Max lines and "read more" for long body text: not specified.
- Dark theme and a disabled card: not designed (`--card-surface-disabled` exists).

## Gap analysis

| Requirement                                  | Status  | Note                          |
| -------------------------------------------- | ------- | ----------------------------- |
| Vertical, left and right horizontal          | Done    |                               |
| Default, hover, selected, dimmed             | Done    | hover only when selectable    |
| Header, toolbar, status, image, footer parts | Done    |                               |
| Aspect ratios of the image                   | Done    |                               |
| Selection by keyboard and screen reader      | Done    | one button with aria-pressed  |
| Colour strip                                 | Done    | optional                      |
| Secondary content, list, progress            | Partial | left to the caller; no tokens |
| Other status tones, card types               | Partial | extrapolated / not drawn      |
| Disabled, loading, dark theme                | Missing | not designed                  |
