import { Breadcrumb } from '@/components/Breadcrumb'
import type { Args, Story } from './story'

const trail = (levels: number) =>
  ['Home', 'Projects', 'Tensile tests', 'Series 4', 'Specimen 12']
    .slice(0, levels)
    .map((label) => ({ label, href: '#/design-system/breadcrumb' }))

export const breadcrumbStory: Story = {
  name: 'Breadcrumb',
  description: 'Shows where a page sits and links back up.',
  controls: {
    levels: {
      type: 'select',
      initial: '5',
      options: ['2', '3', '4', '5'],
    },
    maxItems: {
      type: 'select',
      initial: 'none',
      options: ['none', '2', '3', '4'],
    },
    leadingSeparator: { type: 'boolean', initial: false },
  },
  render: (args: Args, log) => {
    const max = args.maxItems === 'none' ? undefined : Number(args.maxItems)
    return (
      <Breadcrumb
        // A new key collapses it again when the controls change.
        key={`${args.levels} ${args.maxItems}`}
        items={trail(Number(args.levels ?? 5)).map((item) => ({
          ...item,
          onClick: () => log(`onClick "${item.label}"`),
        }))}
        maxItems={max}
        leadingSeparator={Boolean(args.leadingSeparator)}
      />
    )
  },
  code: (args) => {
    const props = [
      'items={items}',
      args.maxItems !== 'none' && `maxItems={${args.maxItems}}`,
      args.leadingSeparator && 'leadingSeparator',
    ].filter(Boolean)
    return `<Breadcrumb ${props.join(' ')} />`
  },
  examples: [
    {
      name: 'Two levels',
      args: { levels: '2', maxItems: 'none' },
    },
    {
      name: 'Collapsed',
      args: { levels: '5', maxItems: '3' },
    },
    {
      name: 'With leading slash',
      args: { levels: '3', maxItems: 'none', leadingSeparator: true },
    },
  ],
}
