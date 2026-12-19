# LoadCell

Source: `Universal Testing Machine – 3D Viewer.html`, load cell (read 2026-12-19). There is no Figma design.

## Purpose and usage

Shows the load cell on its own, in 3D, with its name and description.

## Anatomy

3D view, view controls (optional), caption. The model: Mounting plate, sensor, signal connector and lead.

## Variants, sizes, colours, behaviour and API

Those of `PartViewer`, the same for every machine part: see [LoadFrame.spec.md](../LoadFrame/LoadFrame.spec.md).

## Open questions

None.

## Gap analysis

| Requirement                      | Status | Note                                     |
| -------------------------------- | ------ | ---------------------------------------- |
| Model ported from the HTML       | Done   | Checked on the style guide               |
| Caption, view and controls props | Done   | From PartViewer                          |
| Rotate and zoom by pointer, keys | Done   | Not covered by tests: jsdom has no WebGL |
