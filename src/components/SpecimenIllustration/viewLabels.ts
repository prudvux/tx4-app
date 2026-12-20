/** What each view shows, used to name the drawing. */
export const viewLabels = {
  top: 'top view',
  isometric: 'isometric view',
  front: 'front view',
  extra: 'alternative view',
  tag: 'with tag',
  gripped: 'in grips',
  'gage-length': 'gage length',
  'cross-section': 'cross section',
  width: 'width',
  thickness: 'thickness',
  diameter: 'diameter',
  'inner-diameter': 'inner diameter',
  'outer-diameter': 'outer diameter',
  length: 'length',
}

export type SpecimenView = keyof typeof viewLabels
