import { useState } from 'react'
import { Screensaver, type ScreensaverPhase } from '@/components/Screensaver'
import type { Story } from './story'

const phases = ['auto', 'elastic', 'yielding', 'breaking', 'fractured']

function Demo({
  material,
  value,
  phase,
  animate,
  log,
}: {
  material: string
  value: number
  phase?: ScreensaverPhase
  animate: boolean
  log: (message: string) => void
}) {
  const [open, setOpen] = useState(true)
  return (
    // A transform makes the fixed screensaver fill this box and not the page.
    <div
      style={{
        position: 'relative',
        height: 480,
        transform: 'translateZ(0)',
        background: 'var(--surface-canvas)',
      }}
    >
      <p style={{ margin: 16 }}>
        The app is behind the scrim.{' '}
        <button type="button" onClick={() => setOpen(true)}>
          Show screensaver
        </button>
      </p>
      {open && (
        <Screensaver
          key={`${value}-${phase}-${animate}`}
          material={material}
          value={value}
          phase={phase}
          animate={animate}
          onDismiss={() => {
            log('onDismiss')
            setOpen(false)
          }}
        />
      )}
    </div>
  )
}

export const screensaverStory: Story = {
  name: 'Screensaver',
  description:
    'Full-screen away mode: material, test phase and progress, readable from a distance. Click, Enter, Space or Escape dismisses it.',
  wide: true,
  controls: {
    material: { type: 'text', initial: 'STRUCTURAL STEEL A36' },
    value: { type: 'text', initial: '26' },
    phase: { type: 'select', initial: 'auto', options: phases },
    animate: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Demo
      material={String(args.material)}
      value={Number(args.value) || 0}
      phase={
        phases.slice(1).includes(String(args.phase))
          ? (args.phase as ScreensaverPhase)
          : undefined
      }
      animate={Boolean(args.animate)}
      log={log}
    />
  ),
  code: (args) =>
    `<Screensaver material="${args.material}" value={${Number(args.value) || 0}}${
      args.phase && args.phase !== 'auto' ? ` phase="${args.phase}"` : ''
    } onDismiss={leaveAwayMode} />`,
  examples: [
    {
      name: 'Elastic, 0%',
      args: { material: 'STRUCTURAL STEEL A36', value: '0' },
    },
    {
      name: 'Yielding, 26%',
      args: { material: 'STRUCTURAL STEEL A36', value: '26' },
    },
    {
      name: 'Breaking, 61%',
      args: { material: 'STRUCTURAL STEEL A36', value: '61' },
    },
    {
      name: 'Fractured, 91%',
      args: { material: 'STRUCTURAL STEEL A36', value: '91' },
    },
  ],
}
