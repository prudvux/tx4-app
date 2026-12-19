import { Icon } from '@/components/Icon'
import { Tag, type TagProps } from '@/components/Tag'
import type { Story } from './story'

const colours = [
  'orange',
  'blue',
  'cyan',
  'pink',
  'purple',
  'red',
  'neutral',
  'green',
]

export const tagStory: Story = {
  name: 'Tag',
  description: 'A non-interactive label for a category.',
  controls: {
    text: { type: 'text', initial: 'Tag' },
    color: { type: 'select', initial: 'orange', options: colours },
    size: { type: 'select', initial: 'regular', options: ['regular', 'large'] },
    icon: { type: 'boolean', initial: true },
  },
  render: (args) => (
    <Tag
      color={args.color as TagProps['color']}
      size={args.size as TagProps['size']}
      icon={args.icon ? <Icon name="documents/search" /> : undefined}
    >
      {String(args.text)}
    </Tag>
  ),
  code: (args) => {
    const attributes = [
      `color="${args.color}"`,
      args.size === 'large' && 'size="large"',
      args.icon && 'icon={<Icon name="documents/search" />}',
    ].filter(Boolean)
    return `<Tag ${attributes.join(' ')}>${args.text}</Tag>`
  },
  examples: ['regular', 'large'].flatMap((size) =>
    colours.map((color) => ({
      name: `${color}, ${size}`,
      args: { text: 'Tag', color, size, icon: true },
    })),
  ),
}
