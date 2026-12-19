# Toolbar

Source: Figma "For Discussion with Rene" (`jiPtRrHokDe7rUzG5yItVU`), read 2026-12-19:
collapsed `1163:101207`, expanded `1163:96902`, Start enabled `733:64501`, Stop
enabled `733:64976`.

## Purpose and usage

Machine controls along the bottom edge of the screen. It can be tucked away to
leave only its handle. Written usage rules: not specified.

## Anatomy

A dark bar with rounded top corners; a round handle half above it; five actions,
then Start and Stop, then five actions. Each action is an icon over a label.

## Variants

| Property  | Values               | Default |
| --------- | -------------------- | ------- |
| Collapsed | true, false          | false   |
| Test      | idle, ready, running | idle    |

| State   | Start   | Stop    | Enabled actions       |
| ------- | ------- | ------- | --------------------- |
| idle    | off     | off     | Zero The Force, Print |
| ready   | enabled | off     | All except Evaluate   |
| running | off     | enabled | Light, Swap, Record   |

## Sizes

| Part       | Height | Width | Padding | Gap | Radius | Text            | Icon |
| ---------- | ------ | ----- | ------- | --- | ------ | --------------- | ---- |
| Bar        | 112    | full  | 16 24   | 40  | 16 top | -               | -    |
| Collapsed  | 24     | full  | -       | -   | 16 top | -               | -    |
| Action     | 80     | 110   | 4 8     | 4   | 12 top | label small, 14 | 44   |
| Start/Stop | 80     | 160   | 20 16   | 8   | 12     | heading H1, 24  | 40   |
| Handle     | 44     | 44    | -       | -   | full   | -               | 32   |

Groups: actions 16 apart, Start and Stop 24 apart.

## Colours by variant and state

| Part       | State    | Background             | Text / icon               |
| ---------- | -------- | ---------------------- | ------------------------- |
| Bar        | -        | `--colour-neutral-800` | -                         |
| Handle     | default  | `--colour-neutral-300` | `--colour-neutral-800`    |
| Action     | default  | none                   | neutral-300, white icon   |
| Action     | disabled | none                   | same at 50% opacity       |
| Start      | enabled  | `--colour-green-600`   | white, half-white rim     |
| Stop       | enabled  | `--colour-red-600`     | white, half-white rim     |
| Start/Stop | disabled | `--colour-neutral-700` | white, all at 70% opacity |

Hover and pressed are not readable in the design (see open questions). Used:
actions neutral-700 and neutral-900, Start and Stop `--action-success` and
`--action-danger`, handle neutral-400.

## Behaviour and accessibility

The handle shows and hides the bar (`aria-expanded`). Collapsed controls are
hidden from keyboard and screen readers. Everything is a native button in a group
named "Machine controls"; Tab moves between them. Under 1400px the bar tightens
and labels wrap to two lines; under 900px it stacks, with Start and Stop on top.

## Component API

| Prop              | Type                             | Default  | Description                      |
| ----------------- | -------------------------------- | -------- | -------------------------------- |
| testState         | `'idle' \| 'ready' \| 'running'` | `'idle'` | Which controls are enabled       |
| collapsed         | `boolean`                        | -        | Controlled collapse              |
| defaultCollapsed  | `boolean`                        | `false`  | Initial collapse if uncontrolled |
| onCollapsedChange | `(collapsed) => void`            | -        | The handle was pressed           |
| leadingActions    | `ToolbarActionItem[]`            | design's | Replaces the left actions        |
| trailingActions   | `ToolbarActionItem[]`            | design's | Replaces the right actions       |
| onAction          | `(id) => void`                   | -        | An action was pressed            |
| onStart, onStop   | `() => void`                     | -        | Start or Stop was pressed        |

## Open questions

- Collapsing hides Stop, even while a test runs. Should a running test keep the
  bar open, or keep Stop visible?
- The Start and Stop enabled frames show no handle. It is kept in every state.
- Hover and pressed variants: Figma reported the nodes as not selectable.
- "Xtens Light On" has no design for the light being on versus off.

## Gap analysis

| Requirement                    | Status  | Note                                       |
| ------------------------------ | ------- | ------------------------------------------ |
| Collapsed and expanded         | Done    |                                            |
| Idle, ready and running states | Done    |                                            |
| Sizes and colours              | Done    | Compared in the browser at 1804px          |
| Rim on enabled Start and Stop  | Differs | Half-white mix in place of two raw colours |
| Chevron, caret and ban icons   | Differs | The project's `Icon`, not Figma's export   |
| Machine action icons           | Done    | Figma's SVGs, in `icons/`                  |
| Hover and pressed              | Differs | Assumed, see above                         |
| Keyboard, focus and names      | Done    |                                            |
| Narrow widths                  | Done    | Not designed; checked at 1180px and 700px  |
