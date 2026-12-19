import { Toolbar, type ToolbarTestState } from '@/components/Toolbar'
import type { Story } from './story'

export const toolbarStory: Story = {
  name: 'Toolbar',
  description:
    'Machine controls along the bottom of the screen: actions around Start and Stop.',
  wide: true,
  controls: {
    testState: {
      type: 'select',
      initial: 'ready',
      options: ['idle', 'ready', 'running'],
    },
    collapsed: { type: 'boolean', initial: false },
  },
  render: ({ testState, collapsed }, log) => (
    // Room above for the handle, which sits half outside the bar.
    <div style={{ width: '100%', paddingTop: 'var(--spacing-400)' }}>
      <Toolbar
        testState={testState as ToolbarTestState}
        collapsed={collapsed === true}
        onCollapsedChange={(next) =>
          log(next ? 'collapse (use the control)' : 'expand (use the control)')
        }
        onAction={log}
        onStart={() => log('start')}
        onStop={() => log('stop')}
      />
    </div>
  ),
  code: ({ testState, collapsed }) =>
    `<Toolbar testState="${testState}"${collapsed ? ' collapsed' : ''} />`,
  examples: [
    { name: 'Collapsed', args: { testState: 'idle', collapsed: true } },
    { name: 'Expanded', args: { testState: 'idle', collapsed: false } },
    { name: 'Start enabled', args: { testState: 'ready', collapsed: false } },
    { name: 'Stop enabled', args: { testState: 'running', collapsed: false } },
  ],
}
