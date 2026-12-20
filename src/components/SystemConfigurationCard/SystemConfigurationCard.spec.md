# SystemConfigurationCard

Source: https://www.figma.com/design/jiPtRrHokDe7rUzG5yItVU/For-Discussion-with-Rene?node-id=1163-104470
(read 2026-12-19; sibling cards in frame 1163:104469).

## Purpose and usage

One saved system configuration in a list: who made it, a picture of what sets it
apart, and its force limits.

## Anatomy

Header (date, author, "More"), thumbnail, title, fmax and calibrated range.

## Variants

The design draws four thumbnails; `highlight` chooses among them and any other part.

| Thumbnail           | `highlight`      | In colour                             |
| ------------------- | ---------------- | ------------------------------------- |
| Test area           | `testArea`       | crosshead, load cell, grips, specimen |
| Clip-on / side unit | the extensometer | the extensometer only                 |
| Load cell           | `loadCell`       | the load cell only                    |

Default: the fitted extensometer, or the test area when there is none.

## Sizes and colours

Drawn 332px wide (290–340px), padding 8/12/12px, gap 12px, radius 12px. Thumbnail
3:2, `--colour-neutral-50`, hairline `--border-light`; the whole machine in
greyscale at 30% opacity behind the highlighted part. Title `--font-size-h2`
semibold on two lines; date 14px, author and values 16px.

## Behaviour and accessibility

- With `onOpen`, a button named "Open <title>" covers the card; "More" stays above.
- The thumbnail is one image named after the part it zooms in on, `aria-busy`
  until drawn, and reads "No 3D preview" without WebGL.
- Pictures are rendered from the 3D machine with one shared WebGL renderer, one
  card at a time, and cached by configuration.

## Component API

| Prop                                       | Type                   | Default             |
| ------------------------------------------ | ---------------------- | ------------------- |
| title, date, author, fmax, calibratedRange | string                 | required            |
| extensometer                               | `Extensometer`, `none` | `none`              |
| loadCell, specimen                         | `linked`, `absent`     | `linked`            |
| highlight                                  | part id, `testArea`    | from `extensometer` |
| onOpen, onMore                             | () => void             |                     |
| headingLevel                               | 2–6                    | 3                   |

## Open questions

- Should the extensometer lead the thumbnail by default, as assumed?
- What does "More" open? No menu is designed.

## Gap analysis

| Requirement                     | Status  | Note                                                        |
| ------------------------------- | ------- | ----------------------------------------------------------- |
| Header, title, specs, sizes     | Done    |                                                             |
| Zoomed thumbnail per setup      | Done    |                                                             |
| Faded machine behind the part   | Done    |                                                             |
| Test area: lower beam in colour | Differs | The 3D model has no dark lower beam, unlike Figma's picture |
| Machine appearance              | Differs | Our 3D model, not Figma's photo                             |
| "More" menu                     | Missing | Supplied by the app through `onMore`                        |

## Long text

The title and the author stay on one line and end in an ellipsis. Only when cut off, hovering shows the whole text in a tooltip; the title's also shows while the card has keyboard focus. This replaces the earlier two-line title.
