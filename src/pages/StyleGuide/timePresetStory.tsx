import { TimePreset } from '@/components/TimePreset'
import type { Args, Story } from './story'

const options = [
  { value: '15m', label: 'Last 15 minutes' },
  { value: '1h', label: 'Last hour' },
  { value: '24h', label: 'Last 24 hours' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
]

const props = (args: Args) => ({
  label: String(args.label),
  helperText: 'Choose a preset duration',
  error: args.error ? 'Select a valid preset' : false,
  disabled: Boolean(args.disabled),
})

export const timePresetStory: Story = {
  name: 'Time preset',
  description: 'Choose one preset duration.',
  controls: {
    label: { type: 'text', initial: 'Time preset' },
    error: { type: 'boolean', initial: false },
    disabled: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <TimePreset
      {...props(args)}
      options={options}
      defaultValue={args.filled ? '24h' : ''}
      onValueChange={(value) => log(`onValueChange "${value}"`)}
    />
  ),
  code: (args) =>
    `<TimePreset label="${args.label}" options={presets}${args.error ? ' error="Select a valid preset"' : ''}${args.disabled ? ' disabled' : ''} />`,
  examples: [
    ['default', {}],
    ['filled', { filled: true }],
    ['error', { error: true }],
    ['disabled', { disabled: true }],
  ].map(([name, extra]) => ({
    name: String(name),
    args: {
      label: 'Time preset',
      error: false,
      disabled: false,
      ...(extra as Args),
    },
  })),
}
