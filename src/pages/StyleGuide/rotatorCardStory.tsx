import { Icon } from '@/components/Icon'
import { RotatorCard } from '@/components/RotatorCard'
import { Tag } from '@/components/Tag'
import videoXtens from './images/videoxtens.png'
import type { Story } from './story'

const tag = (
  <Tag icon={<Icon name="symbols/exclamation-triangle" />}>
    In use • Calibration expiring
  </Tag>
)

export const rotatorCardStory: Story = {
  name: 'Rotator Card',
  description:
    'An item in a rotating list: the current one, and the smaller faded ones waiting.',
  wide: true,
  controls: {
    variant: {
      type: 'select',
      options: ['default', 'smaller'],
      initial: 'default',
    },
    title: { type: 'text', initial: 'VideoXtens 2-120 HP' },
    subtitle: { type: 'text', initial: 'VideoXtens01 • SN 243508' },
    tag: { type: 'boolean', initial: true },
  },
  render: (args, log) => (
    <RotatorCard
      variant={args.variant as 'default' | 'smaller'}
      title={String(args.title)}
      subtitle={String(args.subtitle)}
      image={videoXtens}
      tag={args.tag ? tag : undefined}
      onSelect={() => log('onSelect')}
    />
  ),
  code: (args) =>
    `<RotatorCard${args.variant === 'smaller' ? ' variant="smaller"' : ''} title="${args.title}" subtitle="${args.subtitle}" image={picture}${args.tag ? ' tag={<Tag>…</Tag>}' : ''} />`,
  examples: ['default', 'smaller'].map((variant) => ({
    name: variant,
    args: {
      variant,
      title: 'VideoXtens 2-120 HP',
      subtitle: 'VideoXtens01 • SN 243508',
      tag: true,
    },
  })),
}
