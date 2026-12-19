# UpperGrip

Source: `Universal Testing Machine – 3D Viewer.html`, upper grip (read 2026-12-19). There is no Figma design.

## Purpose and usage

Shows the upper grip on its own, in 3D, with its name and description.

## Anatomy

3D view, view controls (optional), caption. The model: Adapter, two jaw bodies with serrated inserts, end plates, side flange, hex clamping nut.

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
