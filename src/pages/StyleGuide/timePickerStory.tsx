import { TimePicker } from '@/components/TimePicker'
import type { Story } from './story'

export const timePickerStory: Story = {
  name: 'Time picker',
  description: 'Choose a time, from wheels or from a list.',
  wide: true,
  controls: {
    mode: {
      type: 'select',
      initial: 'scroll',
      options: ['scroll', 'dropdown'],
    },
  },
  render: (args, log) => (
    <TimePicker
      key={String(args.mode)}
      mode={args.mode as 'scroll' | 'dropdown'}
      defaultValue={args.mode === 'dropdown' ? '10:45' : '14:32:22'}
      onConfirm={(value) => log(`onConfirm ${value}`)}
      onCancel={() => log('onCancel')}
    />
  ),
  code: (args) =>
    args.mode === 'dropdown'
      ? '<TimePicker mode="dropdown" onConfirm={setTime} />'
      : '<TimePicker onConfirm={setTime} />',
  examples: ['scroll', 'dropdown'].map((mode) => ({
    name: mode,
    args: { mode },
  })),
}
