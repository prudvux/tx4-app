# Detail Drawer

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=325-31 (read 2026-12-19)

One component with its atomic parts (Header, Footer). Figma `Size` = Small, Medium, Large; `Scrim` boolean. The docs add two variants, Inline and Overlay.

## Purpose and usage

Opens from the side to show one object's details or a focused configuration task, keeping the page that launched it in view. Use for inspecting a specimen, run, method, machine or record; for a focused change tied to that object; for going one level deeper and returning with Back.

Do not use it for long multi-step tasks or anything that deserves its own URL (use a page), brief confirmations (use a dialog), machine alarms, or on top of another drawer (replace the content instead). Prefer Inline; use Overlay when the page cannot give up width or the task needs more focus. Reserve Large for Overlay content that needs the width.

## Anatomy

1. Header: Back (only after internal navigation), title, optional description, Close.
2. Body: the caller's content; it alone scrolls.
3. Footer (optional): metadata (two lines) at the start; secondary and primary actions at the end.
4. Scrim (Overlay only).

## Variants

| Property | Values                                         | Default  |
| -------- | ---------------------------------------------- | -------- |
| variant  | inline, overlay                                | `inline` |
| size     | small, medium, large (large only with overlay) | `small`  |

## Sizes

| Size   | Width  |
| ------ | ------ |
| small  | 462px  |
| medium | 948px  |
| large  | 1596px |

No tokens exist for the widths. Each is limited to 100% of the space. Height is 100% of the application height.

| Part   | Padding              | Gap                                                   | Text                                                                                    | Icon |
| ------ | -------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------- | ---- |
| Header | 24 (`--spacing-300`) | 16 (`--spacing-200`), 4 between title and description | title `--font-size-h1` semibold, description `--font-size-body` / `--line-height-large` | 32   |
| Body   | 24                   | 16                                                    | `--font-size-body` not imposed                                                          | -    |
| Footer | 12 / 24              | 16                                                    | `--font-size-label-small`                                                               | -    |

## Colours

| Part                   | Token                                               |
| ---------------------- | --------------------------------------------------- |
| Surface                | `--drawer-surface-default`                          |
| Dividers and left edge | `--drawer-border-default`                           |
| Title                  | `--drawer-text-heading`                             |
| Description and body   | `--drawer-text-sub-heading`                         |
| Metadata               | `--drawer-text-meta-data`                           |
| Back and Close icons   | `--drawer-icon-default`                             |
| Scrim                  | `--surface-scrim-base` at `--surface-scrim-opacity` |

Hover, focus and disabled come from the Button (tertiary).

## Behaviour and accessibility

- Controlled: `open` shows it. Close, Escape and nothing else call `onClose`; it closes only when the caller sets `open` to false, so unsaved-change warnings go in `onClose`. Clicking the scrim does nothing (not in the design).
- Escape is ignored while a list or picker inside the drawer is open, so it closes that first.
- Overlay is a modal `dialog`: focus stays inside (Tab and Shift+Tab wrap) and the page behind is covered. Inline is a non-modal `complementary` region; the page stays usable.
- The visible title is the accessible name; the description is associated with it.
- On opening, focus goes to the title. When the view changes (`viewKey`, by default the title), focus goes to the new title, which announces it. On closing, focus returns to the control that opened it.
- Back is shown only when `onBack` is given. The caller keeps each view's content, scroll and inputs.
- Back and Close have different names; `backLabel` and `closeLabel` can name the object.
- Primary action processing and duplicate-submission protection belong to the caller's button (`disabled`, `aria-busy`).

## Component API

| Prop                    | Type                             | Default  | Description                          |
| ----------------------- | -------------------------------- | -------- | ------------------------------------ |
| open                    | boolean                          | -        | Shown or not                         |
| onClose                 | `() => void`                     | -        | Close or Escape was asked            |
| variant                 | `'inline' \| 'overlay'`          | `inline` |                                      |
| size                    | `'small' \| 'medium' \| 'large'` | `small`  | `large` is typed only for overlay    |
| title                   | string                           | -        | Heading and accessible name          |
| description             | ReactNode                        | -        | Under the title                      |
| headingLevel            | `2 \| 3 \| 4`                    | 2        |                                      |
| onBack                  | `() => void`                     | -        | Shows Back                           |
| backLabel               | string                           | "Back"   |                                      |
| closeLabel              | string                           | "Close"  |                                      |
| viewKey                 | string                           | `title`  | Identifies the internal view         |
| metadata                | ReactNode                        | -        | Footer start                         |
| actions                 | ReactNode                        | -        | Footer end, secondary before primary |
| children                | ReactNode                        | -        | Body                                 |
| className, ref, ...rest | div props                        | -        | Go to the panel                      |

## Open questions

- The docs give radius 8px; the panels on the sample screens (with scrim) are square. Followed the screens.
- Back is drawn in every variant but the docs say to show it only after internal navigation. Followed the docs.
- The docs list Inline for Small and Medium only and give no screen layout for it; Inline is built as a column the caller places beside the page.
- Inline: whether page controls stay reachable is "to be defined". Assumed yes.
- Scrim click, and any animation when opening, are not specified. Neither is done.
- The back shortcut is "to confirm" in the docs; none is added.
- No narrow-screen design; the drawer takes the full width when the screen is narrower than its size.
- The title is capitalised in the design (`text-transform: capitalize`), which changes ids such as "specimen-a1".
- The title takes focus to announce the view but shows no focus ring, since it is not a control.

## Gap analysis

| Requirement                                                                            | Status  | Note                                                                                |
| -------------------------------------------------------------------------------------- | ------- | ----------------------------------------------------------------------------------- |
| Inline and overlay; small, medium, large (large overlay only)                          | Done    | Enforced by the types                                                               |
| Widths 462 / 948 / 1596, full height, not wider than the space                         | Done    | Medium and large not viewed: the test window was narrower than 1596                 |
| Header 24 padding, 16 gap, 32 icons, H1 title, description                             | Done    |                                                                                     |
| Persistent header and footer, scrolling body                                           | Done    | Seen in the browser                                                                 |
| Footer metadata and secondary and primary actions                                      | Done    | Actions are passed by the caller                                                    |
| Scrim on overlay                                                                       | Done    |                                                                                     |
| Back only after internal navigation                                                    | Done    | When `onBack` is given                                                              |
| Close and Escape ask to close; unsaved-change protection                               | Done    | Caller decides in `onClose`                                                         |
| Escape closes an open list first                                                       | Partial | Relies on the control setting `aria-expanded`                                       |
| Focus on open, on view change, back to opener                                          | Done    |                                                                                     |
| Restore focus to the control that opened a nested view on Back; keep scroll and inputs | Missing | The views are the caller's content                                                  |
| Modal focus trap (overlay)                                                             | Partial | Tab wraps; the page behind is not made inert for screen readers beyond `aria-modal` |
| Accessible name and description; distinct Back and Close names                         | Done    |                                                                                     |
| Announce validation and processing outcomes                                            | Missing | Belongs to the content and buttons                                                  |
| Radius 8 (docs)                                                                        | Differs | Square, as on the sample screens                                                    |
