# Specimen

Source: `Universal Testing Machine – 3D Viewer.html`, specimen (read 2026-12-19). There is no Figma design.

## Purpose and usage

Shows the specimen on its own, in 3D, with its name and description.

## Anatomy

3D view, view controls (optional), caption. The model: ISO 527-2 type 1A dog-bone (170 x 20 x 4 mm, 10 mm gauge width, 24 mm shoulder radius), moulded plastic finish, gauge marks at 50 mm, sample number.

## Variants, sizes, colours, behaviour and API

Those of `PartViewer`, the same for every machine part: see [LoadFrame.spec.md](../LoadFrame/LoadFrame.spec.md).

## Open questions

Plastic tensile specimen (confirmed). Type 1A and the natural off-white colour are assumed.

## Gap analysis

| Requirement                      | Status | Note                                     |
| -------------------------------- | ------ | ---------------------------------------- |
| Model ported from the HTML       | Done   | Checked on the style guide               |
| Caption, view and controls props | Done   | From PartViewer                          |
| Rotate and zoom by pointer, keys | Done   | Not covered by tests: jsdom has no WebGL |
