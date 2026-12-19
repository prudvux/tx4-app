import { ContextSwitcher } from '@/components/ContextSwitcher'
import type { Story } from './story'

const items = [
  { id: 'tx', name: 'testXpert', accent: 'X' },
  { id: 'data', name: 'Test Data Management' },
  { id: 'condition', name: 'Condition Monitoring', accent: 'M' },
  { id: 'trend', name: 'Trend Analysis' },
  { id: 'fatigue', name: 'Fatigue Data Evaluation' },
].map((item) => ({ ...item, description: 'Description' }))

export const contextSwitcherStory: Story = {
  name: 'Context switcher',
  description: 'Move between products.',
  wide: true,
  controls: {
    align: { type: 'select', initial: 'start', options: ['start', 'end'] },
  },
  render: (args, log) => (
    // Room for the open panel.
    <div
      style={{
        minHeight: args.open === false ? undefined : 480,
        minWidth: 400,
        textAlign: args.align === 'end' ? 'right' : 'left',
      }}
    >
      <ContextSwitcher
        key={`${args.align}-${args.open}`}
        items={items}
        defaultValue="trend"
        defaultOpen={Boolean(args.open)}
        align={args.align as 'start' | 'end'}
        onChange={(id) => log(`onChange ${id}`)}
      />
    </div>
  ),
  code: () => '<ContextSwitcher items={products} onChange={openProduct} />',
  examples: [
    { name: 'closed', args: { open: false } },
    { name: 'open', args: { open: true } },
  ],
}
