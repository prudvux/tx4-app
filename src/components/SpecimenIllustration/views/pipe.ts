import top from '../assets/pipe-top.svg'
import isometric from '../assets/pipe-isometric.svg'
import front from '../assets/pipe-front.svg'
import tag from '../assets/pipe-tag.svg'
import gageLength from '../assets/pipe-gage-length.svg'
import crossSection from '../assets/pipe-cross-section.svg'
import thickness from '../assets/pipe-thickness.svg'
import innerDiameter from '../assets/pipe-inner-diameter.svg'
import outerDiameter from '../assets/pipe-outer-diameter.svg'

/** Pipe drawings, in the order of the design's columns. */
export const pipeViews = {
  top,
  isometric,
  front,
  tag,
  'gage-length': gageLength,
  'cross-section': crossSection,
  thickness,
  'inner-diameter': innerDiameter,
  'outer-diameter': outerDiameter,
}
