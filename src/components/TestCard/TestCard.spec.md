# TestCard

Source: https://www.figma.com/design/jiPtRrHokDe7rUzG5yItVU/For-Discussion-with-Rene?node-id=1163-96262
(read 2026-12-19). Nodes: add 1163:96274, series 1163:96315, program 1163:96316,
ZwickRoell program 1163:96317.

## Purpose and usage

The cards on the start screen: create a test series, open a recent test series, or
pick a test program. It is separate from `Card`, whose colour strip and divided
header and footer these do not have.

Updated 2026-12-20 from
https://www.figma.com/design/ioHlEhe3OU0ezR3pD7puQf/second-file: frames 1:1783
(variant 1, the default) and 1:2348 (variant 2).

## Anatomy

- Add: plus preview, title, description. The whole card is one button.
- Series: header (badge, date, author, optional lock, optional "More"), picture
  (stress–strain graph with a specimen inset), title, specimen count.
- Program: the same header, picture (specimen drawing), title, standard. A
  ZwickRoell program shows "ZwickRoell" in place of date and author.
- Variant 2 adds a label with the test type at the top left of the picture.

## Variants

| Property   | Values                                                                                                        | Default  |
| ---------- | ------------------------------------------------------------------------------------------------------------- | -------- |
| variant    | `add`, `series`, `program`                                                                                    | required |
| testType   | `tensile`, `compression`, `metal-compression`, `flexure`, `edge-crush`, `bursting-strength`, `shear-strength` | required |
| appearance | `tinted` (variant 1), `tagged` (variant 2)                                                                    | `tinted` |
| source     | `user`, `zwickroell` (program only)                                                                           | `user`   |
| locked     | boolean                                                                                                       | `false`  |

## Sizes

| Width                 | Padding | Gap  | Radius | Picture         | Badge / lock | More |
| --------------------- | ------- | ---- | ------ | --------------- | ------------ | ---- |
| 290–340px (drawn 300) | 12px    | 12px | 12px   | 3:2, 6px radius | 24px         | 40px |

Title `--font-size-h2` semibold, two lines; meta `--font-size-label-medium`
regular; subtitle and description the same size, semibold.

## Colours

| Part                  | Token                                        |
| --------------------- | -------------------------------------------- |
| Card / border         | `--colour-base-white` / `--border-light`     |
| Title                 | `--colour-neutral-900`                       |
| Meta                  | `--text-default-label-dark`                  |
| Subtitle, description | `--actions-text-subtext`                     |
| Specimen / grips      | `--colour-blue-400` / `--colour-neutral-300` |
| Tensile               | pink 50, 100, 200, 500, 600                  |
| Compression types     | emerald (also metal compression, edge crush) |
| Flexure               | violet                                       |
| Bursting strength     | fuchsia                                      |
| Shear strength        | sky blue                                     |

`tinted` pictures use the 50 shade behind and blue 400 specimens. `tagged`
pictures are neutral 50 with blue 300 specimens, and a 100-shade label with a
600-shade dot.

## Behaviour and accessibility

- With `onOpen`, a button named "Open <title>" covers the card; "More" stays a
  separate button above it. Without it the card is static.
- Hover shadow and focus outline are assumed; only the "More" hover is designed.
- The graph, drawing and badge are images with names. The full title is in the
  native tooltip when it is cut off.
- The graph scales `curve` to its own largest strain and stress. Fewer than two
  usable points draws the axes only; no `curve` draws the typical shape.

## Component API

| Prop           | Type                   | Applies to           | Description          |
| -------------- | ---------------------- | -------------------- | -------------------- |
| title          | string                 | all                  | Card title           |
| headingLevel   | 2–6 (default 3)        | all                  | Heading element      |
| description    | string                 | add                  | Text under the title |
| onClick        | () => void             | add                  | Create               |
| testType       | TestType               | series, program      | Picture and colour   |
| date, author   | string                 | series, user program | Header text          |
| specimenCount  | number                 | series               | "4 Specimen"         |
| curve          | `{ strain, stress }[]` | series               | Measured data        |
| standard       | string                 | program              | Subtitle             |
| source         | `user`, `zwickroell`   | program              | Badge and header     |
| locked         | boolean                | series, program      | Lock icon            |
| onOpen, onMore | () => void             | series, program      | Actions              |

Other `<article>` props and `className` pass through.

## Open questions

- The design spells one variant "Sheer Strength"; its label says "Shear
  Strength", which the component uses.
- Metal compression is drawn larger in variant 1 than in variant 2. Both are
  kept as designed.
- What opens from "More"? The menu is not designed here.
- Should the subtitle read "4 Specimens"? Figma says "4 Specimen".

## Gap analysis

| Requirement                      | Status  | Note                                                           |
| -------------------------------- | ------- | -------------------------------------------------------------- |
| Add, series, program, ZwickRoell | Done    |                                                                |
| Variant 1 and variant 2          | Done    | `appearance`                                                   |
| Seven test types                 | Done    | Drawings and typical curves generated from Figma's SVG exports |
| Measured curve                   | Done    | `curve` replaces the typical one                               |
| Sizes, type and colours          | Done    |                                                                |
| "More" hover                     | Done    | From the shared Button                                         |
| "More" menu, click destination   | Missing | The app supplies them through `onMore` and `onOpen`            |
