# ClipOnExtensometer

Source: `Universal Testing Machine – 3D Viewer.html`, clip-on extensometer (read 2026-12-19). There is no Figma design.

## Purpose and usage

Shows the clip-on extensometer on its own, in 3D, with its name and description.

## Anatomy

3D view, view controls (optional), caption. The model: Red sensor housing, two arms with twin guide rods and clips, clamp brackets, setting knob, specimen.

## Variants, sizes, colours, behaviour and API

Those of `PartViewer`, the same for every machine part: see [LoadFrame.spec.md](../LoadFrame/LoadFrame.spec.md).

## Open questions

The specimen is included so that the clips have something to hold.

## Gap analysis

| Requirement                      | Status | Note                                     |
| -------------------------------- | ------ | ---------------------------------------- |
| Model ported from the HTML       | Done   | Checked on the style guide               |
| Caption, view and controls props | Done   | From PartViewer                          |
| Rotate and zoom by pointer, keys | Done   | Not covered by tests: jsdom has no WebGL |
