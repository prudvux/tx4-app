import { RadioButton, type RadioButtonProps } from '@/components/RadioButton'
import type { Args, Story } from './story'

const states: [string, Args][] = [
  ['Default', {}],
  ['Selected', { selected: true }],
  ['Disabled', { disabled: true }],
  ['Selected disabled', { selected: true, disabled: true }],
]

export const radioButtonStory: Story = {
  name: 'Radio button',
  description: 'Choose one of a few visible options.',
  controls: {
    size: {
      type: 'select',
      initial: 'medium',
      options: ['small', 'medium', 'large'],
    },
    label: { type: 'text', initial: 'Label' },
    disabled: { type: 'boolean', initial: false },
  },
  render: (args, log) => {
    // The preview is a group of two; each example is a single radio.
    if (args.example) {
      return (
        <RadioButton
          size={args.size as RadioButtonProps['size']}
          label={String(args.label)}
          defaultChecked={Boolean(args.selected)}
          disabled={Boolean(args.disabled)}
        />
      )
    }
    return (
      <fieldset style={{ border: 0, padding: 0, display: 'grid', gap: 8 }}>
        <legend>Material</legend>
        {['Steel', 'Copper'].map((value, index) => (
          <RadioButton
            key={value}
            name="material"
            value={value}
            size={args.size as RadioButtonProps['size']}
            label={`${args.label} ${index + 1}`}
            disabled={Boolean(args.disabled)}
            onChange={() => log(`onChange "${value}"`)}
          />
        ))}
      </fieldset>
    )
  },
  code: (args) => {
    const size = args.size === 'medium' ? '' : ` size="${args.size}"`
    const disabled = args.disabled ? ' disabled' : ''
    return `<RadioButton name="material" value="steel"${size}${disabled} label="${args.label}" />`
  },
  examples: ['small', 'medium', 'large'].flatMap((size) =>
    states.map(([state, extra]) => ({
      name: `${state}, ${size}`,
      args: { size, label: 'Label', example: true, ...extra },
    })),
  ),
}
