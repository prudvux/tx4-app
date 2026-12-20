// The test program's parameters, from the design (ISO 527-2, tensile).
import breakIcon from './assets/step-break.svg'
import executionIcon from './assets/step-execution.svg'
import extensometerIcon from './assets/step-extensometer.svg'
import gripsIcon from './assets/step-grips.svg'
import preloadIcon from './assets/step-preload.svg'
import resultsIcon from './assets/step-results.svg'
import specimenIcon from './assets/step-specimen.svg'

export type StepId =
  | 'specimen'
  | 'results'
  | 'preload'
  | 'grips'
  | 'execution'
  | 'strain'
  | 'break'

type Base = { id: string; label: string }
export type Parameter = Base &
  (
    | { kind: 'select'; options: string[]; value: string }
    | { kind: 'quantity'; units: string[]; unit: string; value: string }
    | { kind: 'text'; value: string }
    | { kind: 'tags'; options: string[]; value: string[] }
  )

/** A result the test can calculate, switched on in Results & Evaluation. */
export type ResultGroup = {
  id: string
  label: string
  results: { id: string; label: string; selected?: boolean }[]
  parameters: Parameter[]
}

export type TestStep = {
  id: StepId
  title: string
  /** The rail's wording, where the design's differs from the card's. */
  railLabel?: string
  icon: string
  parameters: Parameter[]
  advanced: Parameter[]
}

const enabled = ['Enabled', 'Disabled']
const speeds = ['mm/min', 'mm/s']
const forces = ['N', 'kN']
const lengths = ['nm', 'µm', 'mm', 'cm', 'm', 'in']

const select = (
  id: string,
  label: string,
  options: string[],
  value = options[0],
): Parameter => ({ kind: 'select', id, label, options, value })

const quantity = (
  id: string,
  label: string,
  value: string,
  units: string[],
  unit = units[0],
): Parameter => ({ kind: 'quantity', id, label, value, units, unit })

const modulusPhase = select(
  'modulusPhase',
  'Test phase Tensile modulus determination',
  enabled,
)

export const steps: TestStep[] = [
  {
    id: 'specimen',
    title: 'Test & Specimen Definition',
    icon: specimenIcon,
    parameters: [
      select('curveType', 'Type of curve', [
        'Automatic',
        'Curve 1',
        'Curve 2',
        'Curve 3',
        'Curve 4',
      ]),
      {
        kind: 'text',
        id: 'specimenId',
        label: 'Specimen ID',
        value: 'MET-001',
      },
      {
        kind: 'tags',
        id: 'inputAfterTest',
        label: 'Input after test',
        options: ['Specimen ID', 'Part No', 'Batch No', 'Comment'],
        value: ['Specimen ID', 'Part No'],
      },
    ],
    advanced: [],
  },
  {
    id: 'results',
    title: 'Results & Evaluation',
    icon: resultsIcon,
    parameters: [],
    advanced: [],
  },
  {
    id: 'preload',
    title: 'Test Preparation & Pre-Load',
    railLabel: 'Test Preparation & Pre-load',
    icon: preloadIcon,
    parameters: [
      quantity(
        'gripSeparation',
        'Grip-to-grip separation at start position',
        '115',
        lengths,
        'mm',
      ),
      quantity('preload', 'Pre-load', '10', forces),
    ],
    advanced: [
      quantity('startSpeed', 'Speed, start position', '10', speeds),
      quantity('preloadSpeed', 'Speed, pre-load', '1', speeds),
      select(
        'intelligentPreload',
        'Speed, pre-load with intelligent behaviour',
        enabled,
        'Disabled',
      ),
    ],
  },
  {
    id: 'grips',
    title: 'Specimen Gripping & Force Control',
    icon: gripsIcon,
    parameters: [
      quantity('clampingPressure', 'Clamping pressure', '10', ['bar', 'MPa']),
      select('controllableGrips', 'Controllable specimen grips', enabled),
      select('holdClosing', 'Force constant hold during closing', enabled),
      select('holdClamping', 'Force constant hold during clamping', enabled),
    ],
    advanced: [
      select('closingReference', 'Closing pressure reference', [
        'Clamping pressure',
        'Preset pressure',
      ]),
      quantity('presetPressure', 'Preset clamping pressure', '10', ['bar']),
      quantity('openingTime', 'Opening time', '20', ['s']),
      quantity('closingSpeed', 'Closing speed', '10', ['mm/s', 'mm/min']),
      select('retightening', 'Retightening', enabled),
      select('openAfterTest', 'Open specimen grips after test', [
        'After confirmation',
        'Automatically',
      ]),
      quantity('controlSpeed', 'Control speed', '1', speeds),
      quantity('forceThreshold', 'Force threshold', '10', forces),
      select('regulateTension', 'Regulate tension / retightening', enabled),
    ],
  },
  {
    id: 'execution',
    title: 'Test Execution And Speed',
    railLabel: 'Test Execution and Speed',
    icon: executionIcon,
    parameters: [quantity('testSpeed', 'Test speed', '50', speeds)],
    advanced: [modulusPhase],
  },
  {
    id: 'strain',
    title: 'Strain Measurement & Extensometer',
    icon: extensometerIcon,
    parameters: [
      quantity(
        'gageLength',
        'Gage length standard travel',
        '50',
        lengths,
        'mm',
      ),
    ],
    advanced: [
      select('nominalStrain', 'Nominal strain', [
        'ISO 527-1, Method B',
        'ISO 527-1, Method A',
      ]),
      select('crossheadSwitch', 'Switching to the crosshead', [
        'After extensometer removal',
        'At break',
      ]),
      select('detachExtensometer', 'Detach extensometer', [
        'After detecting yield',
        'After break',
      ]),
    ],
  },
  {
    id: 'break',
    title: 'Test Termination & Break Detection',
    icon: breakIcon,
    parameters: [
      quantity('shutdownThreshold', 'Force shutdown threshold', '20', forces),
      quantity('upperForceLimit', 'Upper force limit', '10000', forces),
    ],
    advanced: [
      quantity('forceReduction', 'Maximum temporal reduction in force', '10', [
        '%/s',
      ]),
      quantity(
        'breakThreshold',
        'Force threshold for break investigation',
        '10',
        forces,
      ),
      quantity('travelAfterBreak', 'Travel after break', '10', ['mm']),
    ],
  },
]

export const resultGroups: ResultGroup[] = [
  {
    id: 'modulus',
    label: 'Tensile Modulus',
    results: [
      { id: 'et', label: 'Tensile Modulus Eₜ (MPa)', selected: true },
      {
        id: 'etBegin',
        label: 'Tensile Modulus, Begin σlow (MPa)',
        selected: true,
      },
      {
        id: 'etEnd',
        label: 'Tensile Modulus, End σhigh (MPa)',
        selected: true,
      },
      {
        id: 'etDeviation',
        label: 'Relative Standard Deviation of Tensile Modulus Sm(rel) (%)',
      },
    ],
    parameters: [
      modulusPhase,
      quantity('modulusSpeed', 'Speed, tensile modulus', '1', speeds),
      quantity('evaluationStart', 'Evaluation start', '0.05', ['%']),
      quantity('evaluationEnd', 'Evaluation end', '0.25', ['%']),
    ],
  },
  // The design draws only the first group's content; these follow ISO 527-1.
  {
    id: 'yield',
    label: 'Yield Point',
    results: [
      { id: 'yieldStress', label: 'Yield stress σy (MPa)', selected: true },
      { id: 'yieldStrain', label: 'Yield strain εy (%)', selected: true },
    ],
    parameters: [],
  },
  {
    id: 'strength',
    label: 'Tensile Strength',
    results: [
      { id: 'strength', label: 'Tensile strength σm (MPa)', selected: true },
      { id: 'strengthStrain', label: 'Strain at tensile strength εm (%)' },
    ],
    parameters: [],
  },
  {
    id: 'breakPoint',
    label: 'Break Point',
    results: [
      { id: 'breakStress', label: 'Stress at break σb (MPa)', selected: true },
      { id: 'breakStrain', label: 'Strain at break εb (%)', selected: true },
    ],
    parameters: [],
  },
  {
    id: 'pointStress',
    label: 'Point Stress',
    results: [
      {
        id: 'stressAtStrain',
        label: 'Stress at a given strain σx (MPa)',
        selected: true,
      },
    ],
    parameters: [],
  },
  {
    id: 'setup',
    label: 'Specimen & Setup',
    results: [
      { id: 'thickness', label: 'Specimen thickness h (mm)', selected: true },
      { id: 'width', label: 'Specimen width b (mm)', selected: true },
      { id: 'area', label: 'Cross-section A₀ (mm²)', selected: true },
    ],
    parameters: [],
  },
]
