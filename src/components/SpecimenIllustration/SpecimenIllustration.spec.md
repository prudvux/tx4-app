# Specimen illustrations

Source: https://www.figma.com/design/ioHlEhe3OU0ezR3pD7puQf/second-file?node-id=1-9170 (read 2026-12-20)

## Purpose and usage

Drawings of the specimen shapes a test can use, to help choose a shape and to show which dimension a field means. They are pictures, not controls: put one inside a button or card to make it selectable.

## Anatomy

One square drawing, 500 x 500 in the design, transparent behind. The drawings in the table share that frame, so views of a shape line up. `gripped` (node 40000004:32614, the specimen held in grips) is a separate 750 x 750 frame and fills more of its square.

## Variants

| Component             | `view` values                                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `FlatSpecimen`        | `top`, `isometric`, `extra`, `tag`, `gripped`, `gage-length`, `cross-section`, `width`, `thickness`                 |
| `RoundSpecimen`       | `top`, `isometric`, `front`, `tag`, `gage-length`, `cross-section`, `diameter`                                      |
| `PipeSpecimen`        | `top`, `isometric`, `front`, `tag`, `gage-length`, `cross-section`, `thickness`, `inner-diameter`, `outer-diameter` |
| `SlabSpecimen`        | `top`, `isometric`, `extra`, `tag`, `cross-section`, `width`, `thickness`                                           |
| `TubeArcSpecimen`     | `top`, `isometric`, `front`, `extra`, `tag`, `cross-section`, `width`, `thickness`, `outer-diameter`                |
| `BoardSpecimen`       | `top`, `isometric`, `tag`, `cross-section`, `width`, `thickness`                                                    |
| `YarnSpecimen`        | `top`, `isometric`, `front`, `extra`                                                                                |
| `LProfileSpecimen`    | `top`, `isometric`, `front`, `cross-section`, `length`                                                              |
| `MeshSpecimen`        | `top`, `isometric`                                                                                                  |
| `DirectInputSpecimen` | `top`, `isometric`                                                                                                  |

The default view is `isometric`. The design's "Extra" column is `extra`; the dimension columns are named after their captions.

## Sizes

`size` sets width and height in pixels, 160 by default. The drawing also shrinks to fit a narrower parent.

## Colours by variant and state

Fixed in the drawings, as exported from Figma. No states.

## Behaviour and accessibility

An `img` named after the shape and view, such as "Pipe specimen, inner diameter". Pass `alt=""` where the drawing only repeats text next to it. The dimension captions in the design ("Width", "Thickness") are not part of the drawings.

## Component API

| Prop   | Type              | Default       | Description                |
| ------ | ----------------- | ------------- | -------------------------- |
| `view` | the shape's views | `'isometric'` | Which drawing to show      |
| `size` | number            | 160           | Width and height in pixels |

Other `img` attributes are passed through.

## Open questions

- The design has no names for the "Extra" views.
- The colours are not bound to the app's tokens, and there is no dark version.

## Gap analysis

| Requirement                    | Status  | Note                                                          |
| ------------------------------ | ------- | ------------------------------------------------------------- |
| All 60 drawings of the design  | Done    | SVG exports, with the canvas layers behind each frame removed |
| Ten shapes, one component each | Done    |                                                               |
| Views typed per shape          | Done    |                                                               |
| Accessible name                | Done    |                                                               |
| Dimension captions             | Differs | Left to the screen that shows the drawing                     |
