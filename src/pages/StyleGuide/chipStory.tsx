import { Chip, type ChipProps } from '@/components/Chip'
import { Icon } from '@/components/Icon'
import type { Args, Story } from './story'

// A drawn stand-in for a photo.
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#99d1d1"/><circle cx="12" cy="9" r="5" fill="#005252"/><circle cx="12" cy="25" r="10" fill="#005252"/></svg>',
)}`

const props = (args: Args) => ({
  size: args.size as ChipProps['size'],
  icon: args.leading === 'icon' ? <Icon name="e-commerce/box" /> : undefined,
  image: args.leading === 'image' ? picture : undefined,
})

export const chipStory: Story = {
  name: 'Chip',
  description: 'A compact item that can be removed.',
  controls: {
    label: { type: 'text', initial: 'Action' },
    size: { type: 'select', initial: 'medium', options: ['medium', 'small'] },
    leading: {
      type: 'select',
      initial: 'icon',
      options: ['icon', 'image', 'none'],
    },
    removable: { type: 'boolean', initial: true },
  },
  render: (args, log) => (
    <Chip
      {...props(args)}
      onRemove={args.removable ? () => log('onRemove') : undefined}
    >
      {String(args.label)}
    </Chip>
  ),
  code: (args) => {
    const attributes = [
      args.size === 'small' && 'size="small"',
      args.leading === 'icon' && 'icon={<Icon name="e-commerce/box" />}',
      args.leading === 'image' && 'image={photo}',
      args.removable && 'onRemove={remove}',
    ].filter(Boolean)
    return `<Chip ${attributes.join(' ')}>${args.label}</Chip>`
  },
  examples: ['medium', 'small'].flatMap((size) =>
    ['icon', 'image', 'none'].map((leading) => ({
      name: `${size}, ${leading}`,
      args: { label: 'Action', size, leading, removable: true },
    })),
  ),
}
