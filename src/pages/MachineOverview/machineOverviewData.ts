// Sample content from the design, until the app has a data source.
export const series = {
  title: 'Tensile Tests_261108_ISO 527-2 (2019)',
  configuration: 'System Configuration_Z010_2026-11-08',
}

export const devices = [
  {
    label: 'Connected Devices',
    value: '7/8',
    icon: 'general/link-2',
    tone: 'info',
  },
  { label: 'Good Condition', value: '7', icon: 'misc/check', tone: 'success' },
  {
    label: 'Requires Attention',
    value: '1',
    icon: 'symbols/exclamation-triangle',
    tone: 'warning',
  },
] as const

export const method = [
  {
    label: 'Type of Curve',
    value: 'Automatic',
    note: 'Derived from the selected material - Plastic',
  },
  {
    label: 'Tensile Modulus',
    value: '1 mm/min',
    note: 'Evaluation window 0.05-0.25%',
  },
  {
    label: 'Test Speed',
    value: '5 mm/min',
    note: 'Preset for the selected test method',
  },
]

export const details = [
  ['System Configuration', series.configuration],
  ['Model', 'Zwicki Z050'],
  ['Test type', 'Tensile'],
  ['Modified On', '2026-11-12 16:08'],
  ['Modified By', 'R. Steiger'],
  ['Signed By', 'R. Steiger'],
  ['Material', 'Plastic'],
]

export const standard = {
  title: 'DIN EN ISO 527-2',
  text: 'DIN EN ISO 527 specifies the test conditions for determining the tensile properties of plastics (moulding and extrusion materials). In Germany, the current edition is DIN EN ISO 527-2:2025-09.',
  points: [
    [
      'Application',
      'Rigid and semi-rigid thermoplastics, thermosets and liquid-crystalline plastics, including filled or short-fibre-reinforced materials. Not suitable for hard foams, sandwich composites, films or sheets less than 1 mm thick; these are covered by ISO 527-3.',
    ],
    [
      'Determined properties',
      'Tensile strength and modulus of elasticity – typically in the strain range of 0.05% to 0.25% – as well as yield and breaking stress and strain.',
    ],
    [
      'Test specimens',
      'Multi-purpose test specimens, for example Type 1A/1B according to ISO 20753, harmonised as Type A1/A2. Typically 10 mm wide, 4 mm thick and with a 75 mm gauge length; either directly moulded or machined from sheets.',
    ],
    [
      'Test speed',
      'Depending on the material and objective – determining the modulus versus strength or fracture – typically between 1 mm/min and 500 mm/min.',
    ],
  ],
}

export const strainLabels = [
  '0.20',
  '0.21',
  '0.22',
  '0.23',
  '0.24',
  '0.25',
  '0.26',
]

// No specimen has been tested yet: the chart shows its axes and legend only.
export const specimens = [
  { label: 'Specimen 1', data: [], colour: 'var(--colour-red-400)' },
  { label: 'Specimen 2', data: [], colour: 'var(--colour-blue-400)' },
  { label: 'Specimen 3', data: [], colour: 'var(--colour-orange-300)' },
  { label: 'Specimen 4', data: [], colour: 'var(--colour-green-300)' },
]

export const stressAxis = { min: 100, max: 1100, step: 100 }
