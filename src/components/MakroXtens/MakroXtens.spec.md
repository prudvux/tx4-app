# MakroXtens

Source: reference picture supplied on 2026-12-19. There is no Figma design and the HTML viewer does not have this part.

## Purpose and usage

Shows the makroXtens extensometer on its own, in 3D, with its name and description.

## Anatomy

3D view, view controls (optional), caption. The model: housing with a black named end, mounting plate, two sprung sensor arms with angled clamp blocks, links and knife edges, specimen.

## Variants, sizes, colours, behaviour and API

Those of `PartViewer`, the same for every machine part: see [LoadFrame.spec.md](../LoadFrame/LoadFrame.spec.md).

## Open questions

- The picture shows only the front, so the depth of the housing and arms is assumed.
- The description text is written for this component; confirm the wording.
- The specimen is included so that the knife edges have something to touch.

## Gap analysis

| Requirement                      | Status | Note                                     |
| -------------------------------- | ------ | ---------------------------------------- |
| Model matches the picture        | Done   | Front view compared on the style guide   |
| Caption, view and controls props | Done   | From PartViewer                          |
| Rotate and zoom by pointer, keys | Done   | Not covered by tests: jsdom has no WebGL |
