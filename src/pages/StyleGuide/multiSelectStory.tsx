import { Icon } from '@/components/Icon'
import { MultiSelect, type MultiSelectOption } from '@/components/MultiSelect'
import type { Args, Story } from './story'

const text = (args: Args, key: string) => String(args[key] ?? '')

const icon = <Icon name="e-commerce/box" size="small" />

const flat: MultiSelectOption[] = [
  'Steel',
  'Aluminium',
  'Copper',
  'Titanium',
  'Brass',
  'Polypropylene',
].map((label) => ({ value: label, label, icon, disabled: label === 'Brass' }))

const tree: MultiSelectOption[] = [
  {
    value: 'Engineering',
    label: 'Engineering',
    children: ['Frontend', 'Backend'].map((label) => ({
      value: label,
      label,
      icon,
    })),
  },
  {
    value: 'Design',
    label: 'Design',
    children: [
      {
        value: 'Product',
        label: 'Product',
        children: [{ value: 'Research', label: 'Research', icon }],
      },
    ],
  },
]

const states: [string, Args][] = [
  ['Default', {}],
  ['Filled', { defaultValue: 'Steel,Copper,Titanium' }],
  ['Disabled', { defaultValue: 'Steel', disabled: true }],
  ['Error', { error: 'Choose at least one' }],
  ['Tree', { type: 'tree', defaultValue: 'Frontend' }],
]

export const multiSelectStory: Story = {
  name: 'Multi-select',
  description: 'Choose several values from a list or a tree.',
  controls: {
    type: { type: 'select', initial: 'flat', options: ['flat', 'tree'] },
    size: { type: 'select', initial: 'normal', options: ['normal', 'large'] },
    label: { type: 'text', initial: 'Materials' },
    placeholder: { type: 'text', initial: 'Select' },
    helperText: { type: 'text', initial: '' },
    error: { type: 'text', initial: '' },
    filterable: { type: 'boolean', initial: true },
    required: { type: 'boolean', initial: true },
    disabled: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <MultiSelect
      key={`${text(args, 'type')} ${text(args, 'defaultValue')}`}
      {...(args.label
        ? { label: text(args, 'label') }
        : { 'aria-label': 'Materials' })}
      options={args.type === 'tree' ? tree : flat}
      defaultValue={text(args, 'defaultValue').split(',').filter(Boolean)}
      defaultExpanded={['Engineering']}
      size={args.size === 'large' ? 'large' : 'normal'}
      placeholder={text(args, 'placeholder') || undefined}
      helperText={text(args, 'helperText')}
      error={text(args, 'error')}
      filterable={Boolean(args.filterable)}
      required={Boolean(args.required)}
      disabled={Boolean(args.disabled)}
      onValueChange={(value) => log(`onValueChange [${value.join(', ')}]`)}
    />
  ),
  code: (args) =>
    [
      '<MultiSelect',
      '  options={options}',
      `  label=${JSON.stringify(text(args, 'label'))}`,
      args.size === 'large' && '  size="large"',
      args.error && `  error=${JSON.stringify(args.error)}`,
      !args.filterable && '  filterable={false}',
      args.required && '  required',
      args.disabled && '  disabled',
      '  onValueChange={setValues}',
      '/>',
    ]
      .filter(Boolean)
      .join('\n'),
  examples: states.map(([state, extra]) => ({
    name: state,
    args: { label: 'Label', filterable: true, ...extra },
  })),
}
