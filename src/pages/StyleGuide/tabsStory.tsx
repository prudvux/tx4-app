import { Icon } from '@/components/Icon'
import { Tabs, type TabsProps } from '@/components/Tabs'
import type { Args, Story } from './story'

const names = ['Overview', 'Details', 'Activity']

const tabs = (args: Args) => {
  const icon = args.icons ? <Icon name="time/calendar" /> : undefined
  return names.map((name) => ({
    value: name,
    label: name,
    leftIcon: icon,
    rightIcon: icon,
    disabled: Boolean(args.disableLast) && name === 'Activity',
    content: args.panels ? `${name} content` : undefined,
  }))
}

export const tabsStory: Story = {
  name: 'Tabs',
  description: 'Organise related content within the current context.',
  wide: true,
  controls: {
    icons: { type: 'boolean', initial: true },
    disableLast: { type: 'boolean', initial: false },
    panels: { type: 'boolean', initial: true },
    activation: {
      type: 'select',
      initial: 'automatic',
      options: ['automatic', 'manual'],
    },
  },
  render: (args, log) => (
    <Tabs
      aria-label="Record sections"
      tabs={tabs(args)}
      activation={args.activation as TabsProps['activation']}
      onValueChange={(value) => log(`onValueChange "${value}"`)}
    />
  ),
  code: (args) =>
    `<Tabs aria-label="Record sections" tabs={tabs}${args.activation === 'manual' ? ' activation="manual"' : ''} />`,
  examples: [
    { name: 'With icons', args: { icons: true } },
    { name: 'Labels only', args: {} },
    { name: 'With a disabled tab', args: { icons: true, disableLast: true } },
  ],
}
