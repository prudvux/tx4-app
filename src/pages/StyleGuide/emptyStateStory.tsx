import { Button } from '@/components/Button'
import { EmptyState, type EmptyStateType } from '@/components/EmptyState'
import { Icon } from '@/components/Icon'
import type { Story } from './story'

const types: EmptyStateType[] = ['loading', 'zero', 'empty', 'error']

const actions: Record<EmptyStateType, string> = {
  loading: 'Stop Loading',
  zero: 'Create New',
  empty: 'Open Filters',
  error: 'Contact Support',
}

export const emptyStateStory: Story = {
  name: 'Empty state',
  description:
    'Shown in place of content: loading, nothing created yet (zero), no results (empty) or an error.',
  wide: true,
  controls: {
    type: { type: 'select', initial: 'empty', options: types },
    size: { type: 'select', initial: 'full', options: ['full', 'card'] },
    illustration: { type: 'boolean', initial: true },
    action: { type: 'boolean', initial: true },
  },
  render: (args, log) => {
    const type = types.includes(args.type as EmptyStateType)
      ? (args.type as EmptyStateType)
      : 'empty'
    return (
      <div style={{ height: args.size === 'card' ? 620 : 720 }}>
        <EmptyState
          type={type}
          size={args.size === 'card' ? 'card' : 'full'}
          illustration={args.illustration ? undefined : null}
          action={
            args.action ? (
              <Button
                size="large"
                severity={type === 'loading' ? 'destructive' : 'secondary'}
                leftIcon={<Icon name="arrows/angle-right" size="large" />}
                rightIcon={<Icon name="arrows/angle-right" size="large" />}
                onClick={() => log(`${actions[type]} clicked`)}
              >
                {actions[type]}
              </Button>
            ) : undefined
          }
        />
      </div>
    )
  },
  code: (args) =>
    `<EmptyState\n  type="${args.type}"${args.size === 'card' ? '\n  size="card"' : ''}\n  action={<Button size="large" severity="secondary">${actions[args.type as EmptyStateType] ?? 'Open Filters'}</Button>}\n/>`,
  examples: types.map((type) => ({
    name: type,
    args: { type, size: 'full', illustration: true, action: true },
  })),
}
