import { Select } from '@/components/Select'
import type { Args, Story } from './story'

const text = (args: Args, key: string) => String(args[key] ?? '')

const options = [
  'Steel',
  'Aluminium',
  'Copper',
  'Titanium',
  'Brass',
  'Carbon fibre',
  'Polypropylene',
].map((label) => ({ value: label, label, disabled: label === 'Brass' }))

const states: [string, Args][] = [
  ['Default', {}],
  ['Filled', { defaultValue: 'Steel' }],
  ['Disabled', { defaultValue: 'Steel', disabled: true }],
  ['Error', { error: 'Choose a material' }],
  ['With search', { filterable: true }],
]

export const selectStory: Story = {
  name: 'Select',
  description: 'Choose one value from a list.',
  controls: {
    size: { type: 'select', initial: 'normal', options: ['normal', 'large'] },
    corner: {
      type: 'select',
      initial: 'default',
      options: ['default', 'sharp'],
    },
    label: { type: 'text', initial: 'Material' },
    placeholder: { type: 'text', initial: 'Select' },
    helperText: { type: 'text', initial: '' },
    error: { type: 'text', initial: '' },
    filterable: { type: 'boolean', initial: false },
    required: { type: 'boolean', initial: true },
    disabled: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Select
      key={text(args, 'defaultValue')}
      {...(args.label
        ? { label: text(args, 'label') }
        : { 'aria-label': 'Material' })}
      options={options}
      defaultValue={text(args, 'defaultValue')}
      size={args.size === 'large' ? 'large' : 'normal'}
      corner={args.corner === 'sharp' ? 'sharp' : 'default'}
      placeholder={text(args, 'placeholder') || undefined}
      helperText={text(args, 'helperText')}
      error={text(args, 'error')}
      filterable={Boolean(args.filterable)}
      required={Boolean(args.required)}
      disabled={Boolean(args.disabled)}
      onValueChange={(value) => log(`onValueChange "${value}"`)}
    />
  ),
  code: (args) => {
    const props = Object.entries(args)
      .filter(([, value]) => value && value !== 'normal' && value !== 'default')
      .filter(([, value]) => value !== 'Select')
      .map(([key, value]) =>
        value === true ? key : `${key}=${JSON.stringify(value)}`,
      )
    return `<Select\n  options={options}\n  ${props.join('\n  ')}\n/>`
  },
  examples: ['normal', 'large'].flatMap((size) =>
    states.map(([state, extra]) => ({
      name: `${state}, ${size}`,
      args: { size, label: 'Label', ...extra },
    })),
  ),
}
