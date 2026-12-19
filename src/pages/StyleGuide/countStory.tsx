import { useState } from 'react'
import { Count } from '@/components/Count'
import type { Story } from './story'

/** Dark text on the light and dark backdrops of the design's phases. */
const backdrops = [
  { until: 25, name: 'Elastic', colour: 'var(--colour-green-600)' },
  { until: 60, name: 'Yielding', colour: '#f5bc00' },
  { until: 90, name: 'Breaking', colour: 'var(--colour-orange-500)' },
  { until: 100, name: 'Fractured', colour: 'var(--colour-red-500)' },
]

function Demo({
  value,
  tone,
  animate,
}: {
  value: number
  tone?: 'light' | 'dark'
  animate: boolean
}) {
  const [run, setRun] = useState(0)
  const phase = backdrops.find((b) => value <= b.until) ?? backdrops[3]
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <div style={{ background: phase.colour }}>
        <Count key={run} value={value} tone={tone} animate={animate} />
      </div>
      {animate && (
        <button type="button" onClick={() => setRun((n) => n + 1)}>
          Replay
        </button>
      )}
    </div>
  )
}

export const countStory: Story = {
  name: 'Count',
  description:
    'The big percentage of the Screensaver screen, 0% to 100%. It can count up one step at a time. The text colour follows the value unless you set the tone.',
  wide: true,
  controls: {
    value: { type: 'text', initial: '26' },
    tone: {
      type: 'select',
      initial: 'auto',
      options: ['auto', 'light', 'dark'],
    },
    animate: { type: 'boolean', initial: false },
  },
  render: (args) => (
    <Demo
      value={Number(args.value) || 0}
      tone={
        args.tone === 'light' || args.tone === 'dark' ? args.tone : undefined
      }
      animate={Boolean(args.animate)}
    />
  ),
  code: (args) =>
    `<Count value={${Number(args.value) || 0}}${
      args.tone === 'light' || args.tone === 'dark'
        ? ` tone="${args.tone}"`
        : ''
    }${args.animate ? ' animate' : ''} />`,
  examples: [
    { name: 'Elastic, 0%', args: { value: '0' } },
    { name: 'Yielding, 26%', args: { value: '26' } },
    { name: 'Breaking, 61%', args: { value: '61' } },
    { name: 'Fractured, 91%', args: { value: '91' } },
    { name: 'Counting up', args: { value: '25', animate: true } },
  ],
}
