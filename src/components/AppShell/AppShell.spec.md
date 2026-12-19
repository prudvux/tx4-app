# AppShell (App shell / Operational Shell)

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=2074-6850 (read 2026-12-18)

Composite built from existing components: `Header` (type 1), `SideNavigation`, and a content body.

## Purpose and usage

The frame of every application screen: header on top, side navigation on the left and the page content in a white body. Three states are drawn: Expanded nav, Collapsed nav and No side nav.

## Anatomy

1. Header (84px, canvas background).
2. Row below the header, gap 16:
   - Side navigation (340px expanded, 76px collapsed), optional.
   - Content body: white, padding 10, top corners `--radius-xxlarge`, fills remaining width and height.

## Variants

| Property | Values                    | Default  |
| -------- | ------------------------- | -------- |
| Side nav | expanded, collapsed, none | expanded |

Side nav is not a prop: it follows the `navigation` slot (given or not) and the `SideNavigation`'s own `collapsed` state.

## Sizes (design frame 1920x1080)

| Part         | Size                             | Padding                               | Gap | Radius           |
| ------------ | -------------------------------- | ------------------------------------- | --- | ---------------- |
| Shell        | fills container                  | none                                  |     |                  |
| Row          | 992 high (container less header) | right 16; left 0 with nav, 16 without | 16  |                  |
| Content body | 1540 / 1804 / 1872 wide          | 10                                    |     | 16 top, 0 bottom |

## Colours

| Part         | Background                    |
| ------------ | ----------------------------- |
| Shell, nav   | `--surface-canvas`            |
| Content body | `--surface-workspace` (white) |

## Behaviour and accessibility

- Header renders `<header>`, navigation `<nav>`, body `<main>` (named by `contentLabel`).
- Body scrolls when content is taller; header and navigation stay.
- Shell fills its container height: give the parent a height (for example `100vh`).
- Responsive behaviour: not specified.

## Component API

| Prop           | Type      | Default | Description                           |
| -------------- | --------- | ------- | ------------------------------------- |
| `header`       | ReactNode | -       | The `Header`                          |
| `navigation`   | ReactNode | -       | The `SideNavigation`; omit for no nav |
| `children`     | ReactNode | -       | Content body                          |
| `contentLabel` | string    | -       | Accessible name of the main landmark  |

## Open questions

- The design's content body is empty; no padding rule beyond 10px is given.
- No skip link, responsive or mobile layout is designed.
- The body's bottom corners are square in the design (it meets the screen edge).

## Gap analysis

| Requirement                          | Status  | Note                                                                     |
| ------------------------------------ | ------- | ------------------------------------------------------------------------ |
| Expanded, collapsed, none states     | Done    | from slot and nav state                                                  |
| Layout gaps and paddings             | Done    | 16 gap, 16 right, 16 left without nav (changed from Figma 24 on request) |
| Content body colour, padding, radius | Done    | 10px has no token                                                        |
| Landmarks                            | Done    | header, nav, main                                                        |
| Responsive / mobile                  | Missing | not designed                                                             |
