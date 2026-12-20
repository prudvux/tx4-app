/** The kinds of test in the design, with the name shown for each. */
export const testTypeLabels = {
  tensile: 'Tensile',
  compression: 'Compression',
  'metal-compression': 'Metal Compression',
  flexure: 'Flexure',
  'edge-crush': 'Edge Crush',
  'bursting-strength': 'Bursting Strength',
  'shear-strength': 'Shear Strength',
}

export type TestType = keyof typeof testTypeLabels

/** Variant 1 of the design tints the picture; variant 2 names the test on it. */
export type TestCardAppearance = 'tinted' | 'tagged'
