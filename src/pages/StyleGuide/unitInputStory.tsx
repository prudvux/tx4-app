import { UnitInput } from '@/components/UnitInput'
import type { Args, Story } from './story'

const text = (args: Args, key: string) => String(args[key] ?? '')

const unitSets: Record<string, string[]> = {
  force: ['N', 'kN', 'lbf'],
  speed: ['mm/min', 'm/min', 'in/min'],
}

const states: [string, Args][] = [
  ['Default', { placeholder: 'Placeholder' }],
  ['Filled', { defaultValue: '10' }],
  ['Long unit', { defaultValue: '10', units: 'speed' }],
  ['Disabled', { defaultValue: '10', disabled: true }],
  ['Error', { defaultValue: '10', error: 'Out of range' }],
  ['Success', { defaultValue: '10', success: 'Within range' }],
]

export const unitInputStory: Story = {
  name: 'Unit input',
  description:
    'A numeric input with a unit picker. Choosing a unit does not convert the number.',
  controls: {
    units: { type: 'select', initial: 'force', options: ['force', 'speed'] },
    size: { type: 'select', initial: 'normal', options: ['normal', 'large'] },
    corner: {
      type: 'select',
      initial: 'default',
      options: ['default', 'sharp'],
    },
    label: { type: 'text', initial: 'Force' },
    defaultValue: { type: 'text', initial: '10' },
    helperText: { type: 'text', initial: '' },
    error: { type: 'text', initial: '' },
    disabled: { type: 'boolean', initial: false },
    readOnly: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <UnitInput
      key={`${text(args, 'units')} ${text(args, 'defaultValue')}`}
      {...(args.label
        ? { label: text(args, 'label') }
        : { 'aria-label': 'Value' })}
      units={unitSets[text(args, 'units')] ?? unitSets.force}
      size={args.size === 'large' ? 'large' : 'normal'}
      corner={args.corner === 'sharp' ? 'sharp' : 'default'}
      defaultValue={text(args, 'defaultValue')}
      placeholder={text(args, 'placeholder')}
      helperText={text(args, 'helperText')}
      error={text(args, 'error')}
      success={text(args, 'success')}
      disabled={Boolean(args.disabled)}
      readOnly={Boolean(args.readOnly)}
      onChange={(event) => log(`onChange "${event.target.value}"`)}
      onUnitChange={(unit) => log(`onUnitChange "${unit}"`)}
    />
  ),
  code: (args) => {
    const units = JSON.stringify(unitSets[text(args, 'units')])
    const props = Object.entries(args)
      .filter(([key, value]) => key !== 'units' && value && value !== 'normal')
      .filter(([, value]) => value !== 'default')
      .map(([key, value]) =>
        value === true ? key : `${key}=${JSON.stringify(value)}`,
      )
    return `<UnitInput\n  units={${units}}\n  ${props.join('\n  ')}\n/>`
  },
  examples: ['normal', 'large'].flatMap((size) =>
    states.map(([state, extra]) => ({
      name: `${state}, ${size}`,
      args: { size, label: 'Label', units: 'force', ...extra },
    })),
  ),
}
