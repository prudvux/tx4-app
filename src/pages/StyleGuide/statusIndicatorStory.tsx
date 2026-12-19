import {
  StatusIndicator,
  type StatusIndicatorProps,
} from '@/components/StatusIndicator'
import type { Story } from './story'

export const statusIndicatorStory: Story = {
  name: 'Status indicator',
  description: 'A round sign of the system’s state.',
  controls: {
    status: {
      type: 'select',
      initial: 'online',
      options: ['online', 'warning', 'offline'],
    },
    clickable: { type: 'boolean', initial: true },
  },
  render: (args, log) => {
    const status = args.status as StatusIndicatorProps['status']
    return args.clickable ? (
      <StatusIndicator status={status} onClick={() => log('onClick')} />
    ) : (
      <StatusIndicator status={status} />
    )
  },
  code: (args) =>
    `<StatusIndicator status="${args.status}"${args.clickable ? ' onClick={open}' : ''} />`,
  examples: ['warning', 'online', 'offline'].map((status) => ({
    name: status,
    args: { status, clickable: true },
  })),
}
