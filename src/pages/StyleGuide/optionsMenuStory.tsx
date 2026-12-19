import { Button } from '@/components/Button'
import { OptionsMenu } from '@/components/OptionsMenu'
import type { Story } from './story'

export const optionsMenuStory: Story = {
  name: 'Options menu',
  description: 'A short list of commands that opens to the right of a button.',
  controls: {
    disabledOption: { type: 'boolean', initial: false },
  },
  render: ({ disabledOption }, log) => (
    <OptionsMenu
      label="Create New"
      options={[
        { id: 'series', label: 'Create new test series' },
        {
          id: 'program',
          label: 'Create new test program',
          disabled: disabledOption === true,
        },
      ]}
      onSelect={log}
    >
      {(trigger) => <Button {...trigger}>Create New</Button>}
    </OptionsMenu>
  ),
  code: () =>
    `<OptionsMenu label="Create New" options={options} onSelect={create}>
  {(trigger) => <Button {...trigger}>Create New</Button>}
</OptionsMenu>`,
  examples: [{ name: 'Default', args: { disabledOption: false } }],
}
