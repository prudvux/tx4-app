import { Toggle } from '@/components/Toggle'
import type { Args, Story } from './story'

const states: [string, Args][] = [
  ['Off', {}],
  ['On', { on: true }],
  ['Off, disabled', { disabled: true }],
  ['On, disabled', { on: true, disabled: true }],
]

export const toggleStory: Story = {
  name: 'Toggle',
  description: 'Turns a setting on or off.',
  controls: {
    label: { type: 'text', initial: 'Auto save' },
    on: { type: 'boolean', initial: false },
    disabled: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Toggle
      // A new key applies the "on" control again.
      key={String(args.on)}
      {...(args.label
        ? { label: String(args.label) }
        : { 'aria-label': 'Auto save' })}
      defaultChecked={Boolean(args.on)}
      disabled={Boolean(args.disabled)}
      onChange={(event) => log(`onChange ${event.target.checked}`)}
    />
  ),
  code: (args) => {
    const props = [
      args.label ? `label="${args.label}"` : 'aria-label="Auto save"',
      args.on && 'defaultChecked',
      args.disabled && 'disabled',
    ].filter(Boolean)
    return `<Toggle ${props.join(' ')} />`
  },
  examples: states.map(([name, extra]) => ({
    name,
    args: { label: 'Label', ...extra },
  })),
}
