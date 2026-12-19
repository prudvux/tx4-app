import { Checkbox, type CheckboxProps } from '@/components/Checkbox'
import type { Args, Story } from './story'

const states: [string, Args][] = [
  ['Default', {}],
  ['Selected', { selected: true }],
  ['Intermediate', { indeterminate: true }],
  ['Disabled', { disabled: true }],
  ['Selected disabled', { selected: true, disabled: true }],
]

export const checkboxStory: Story = {
  name: 'Checkbox',
  description: 'Turn independent options on or off.',
  controls: {
    size: {
      type: 'select',
      initial: 'regular',
      options: ['regular', 'large'],
    },
    label: { type: 'text', initial: 'Label' },
    subtext: { type: 'text', initial: 'Subtext' },
    indeterminate: { type: 'boolean', initial: false },
    disabled: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Checkbox
      size={args.size as CheckboxProps['size']}
      // An empty label leaves the box on its own, which then needs a name.
      {...(args.label
        ? { label: String(args.label) }
        : { 'aria-label': 'Example' })}
      subtext={args.subtext ? String(args.subtext) : undefined}
      indeterminate={Boolean(args.indeterminate)}
      disabled={Boolean(args.disabled)}
      defaultChecked={Boolean(args.selected)}
      onChange={(event) => log(`onChange ${event.target.checked}`)}
    />
  ),
  code: (args) => {
    const props = [
      args.size === 'large' && 'size="large"',
      args.label ? `label="${args.label}"` : 'aria-label="Example"',
      args.label && args.subtext && `subtext="${args.subtext}"`,
      args.indeterminate && 'indeterminate',
      args.disabled && 'disabled',
    ].filter(Boolean)
    return `<Checkbox ${props.join(' ')} />`
  },
  examples: ['regular', 'large'].flatMap((size) =>
    states.map(([state, extra]) => ({
      name: `${state}, ${size}`,
      args: { size, label: 'Label', subtext: 'Subtext', ...extra },
    })),
  ),
}
