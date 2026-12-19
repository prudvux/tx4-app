import { Stepper, type StepperProps } from '@/components/Stepper'
import type { Story } from './story'

const steps = [
  { label: 'Account details', description: 'Add your basic information' },
  { label: 'Verification', description: 'Confirm your identity' },
  { label: 'Complete', description: 'Finish setup and continue' },
]

export const stepperStory: Story = {
  name: 'Stepper',
  description: 'Show progress through steps done in order.',
  wide: true,
  controls: {
    current: { type: 'select', initial: '1', options: ['0', '1', '2', '3'] },
    orientation: {
      type: 'select',
      initial: 'horizontal',
      options: ['horizontal', 'vertical'],
    },
    size: { type: 'select', initial: 'md', options: ['sm', 'md'] },
    type: { type: 'select', initial: 'number', options: ['number', 'check'] },
  },
  render: (args) => (
    <Stepper
      steps={steps}
      current={Number(args.current)}
      orientation={args.orientation as StepperProps['orientation']}
      size={args.size as StepperProps['size']}
      type={args.type as StepperProps['type']}
    />
  ),
  code: (args) => {
    const props = [
      `current={${args.current}}`,
      args.orientation === 'vertical' && 'orientation="vertical"',
      args.size === 'sm' && 'size="sm"',
      args.type === 'check' && 'type="check"',
    ].filter(Boolean)
    return `<Stepper steps={steps} ${props.join(' ')} />`
  },
  examples: ['horizontal', 'vertical'].flatMap((orientation) =>
    ['number', 'check'].map((type) => ({
      name: `${orientation}, ${type}`,
      args: { orientation, type, size: 'md', current: '1' },
    })),
  ),
}
