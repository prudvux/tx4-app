# VideoXtens

Source: reference picture supplied on 2026-12-19. There is no Figma design and the HTML viewer does not have this part.

## Purpose and usage

Shows the videoXtens extensometer on its own, in 3D, with its name and description.

## Anatomy

3D view, view controls (optional), caption. The model: camera body with ribs and name, pointed hood, front bezel with lens, specimen.

## Variants, sizes, colours, behaviour and API

Those of `PartViewer`, the same for every machine part: see [LoadFrame.spec.md](../LoadFrame/LoadFrame.spec.md).

## Open questions

- The picture shows only the side of the camera, so its depth and the lens are assumed.
- The description text is written for this component; confirm the wording.
- The specimen is included because it is what the camera measures.

## Gap analysis

| Requirement                      | Status | Note                                     |
| -------------------------------- | ------ | ---------------------------------------- |
| Model matches the picture        | Done   | Front view compared on the style guide   |
| Caption, view and controls props | Done   | From PartViewer                          |
| Rotate and zoom by pointer, keys | Done   | Not covered by tests: jsdom has no WebGL |
