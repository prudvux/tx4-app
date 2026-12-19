import backIcon from './icons/back.svg'
import evaluateIcon from './icons/evaluate.svg'
import exportIcon from './icons/export.svg'
import lightIcon from './icons/light.svg'
import printIcon from './icons/print.svg'
import recordIcon from './icons/record.svg'
import saveAsIcon from './icons/save-as.svg'
import startPositionIcon from './icons/start-position.svg'
import userSwapIcon from './icons/user-swap.svg'
import zeroForceIcon from './icons/zero-force.svg'

/** What the machine can do next: nothing yet, start a test, or stop one. */
export type ToolbarTestState = 'idle' | 'ready' | 'running'

export type ToolbarActionItem = {
  id: string
  label: string
  /** The icon file, and where it sits in the 44px icon box. */
  icon: { src: string; left?: number; top?: number }
  disabled?: boolean
}

const leading = [
  {
    id: 'zero-force',
    label: 'Zero The Force',
    icon: { src: zeroForceIcon, left: 2.18, top: 6.06 },
  },
  {
    id: 'start-position',
    label: 'Start Position',
    icon: { src: startPositionIcon, left: 2, top: 8.5 },
  },
  { id: 'back', label: 'Back', icon: { src: backIcon, left: 4, top: 7.86 } },
  { id: 'light', label: 'Xtens Light On', icon: { src: lightIcon } },
  { id: 'user-swap', label: 'User Swap', icon: { src: userSwapIcon } },
]

const trailing = [
  { id: 'save-as', label: 'Save As', icon: { src: saveAsIcon } },
  { id: 'export', label: 'Export', icon: { src: exportIcon } },
  {
    id: 'evaluate',
    label: 'Evaluate',
    icon: { src: evaluateIcon, left: 7.94, top: 5.06 },
  },
  {
    id: 'print',
    label: 'Print',
    icon: { src: printIcon, left: 5.56, top: 7.44 },
  },
  {
    id: 'record',
    label: 'Record',
    icon: { src: recordIcon, left: 4.41, top: 11.13 },
  },
]

/** The actions the design leaves enabled in each state. */
const enabled: Record<ToolbarTestState, string[]> = {
  idle: ['zero-force', 'print'],
  ready: [...leading, ...trailing]
    .map((action) => action.id)
    .filter((id) => id !== 'evaluate'),
  running: ['light', 'user-swap', 'record'],
}

export function getToolbarActions(testState: ToolbarTestState) {
  const withState = (action: ToolbarActionItem): ToolbarActionItem => ({
    ...action,
    disabled: !enabled[testState].includes(action.id),
  })

  return {
    leading: leading.map(withState),
    trailing: trailing.map(withState),
  }
}
