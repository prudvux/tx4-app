import { Button } from '@/components/Button'
import { Divider, type DividerProps } from '@/components/Divider'
import { Icon } from '@/components/Icon'
import type { Args, Story } from './story'

const icon = <Icon name="documents/search" size="small" />

function render(args: Args) {
  const content = args.content as string
  const props = {
    orientation: args.orientation,
    lineStyle: args.lineStyle,
    contentPosition: args.position,
    icon: content.includes('icon') ? icon : undefined,
    children:
      content === 'action' ? (
        <Button severity="tertiary" size="small">
          Button
        </Button>
      ) : content.includes('text') ? (
        'Text'
      ) : undefined,
  } as DividerProps

  return args.orientation === 'vertical' ? (
    <div style={{ display: 'flex', justifyContent: 'center', height: 140 }}>
      <Divider {...props} />
    </div>
  ) : (
    <Divider {...props} />
  )
}

const example = (
  orientation: string,
  lineStyle: string,
  position: string,
  content: string,
) => ({
  name: [orientation, lineStyle, content === 'none' ? '' : position, content]
    .filter(Boolean)
    .join(', '),
  args: { orientation, lineStyle, position, content },
})

export const dividerStory: Story = {
  name: 'Divider',
  description: 'Separates content, with an optional label or action.',
  wide: true,
  controls: {
    orientation: {
      type: 'select',
      initial: 'horizontal',
      options: ['horizontal', 'vertical'],
    },
    lineStyle: {
      type: 'select',
      initial: 'solid',
      options: ['solid', 'dotted'],
    },
    content: {
      type: 'select',
      initial: 'text',
      options: ['none', 'text', 'icon and text', 'icon', 'action'],
    },
    position: {
      type: 'select',
      initial: 'center',
      options: ['left', 'center', 'right', 'top', 'bottom'],
    },
  },
  render,
  code: (args) => {
    const attributes = [
      args.orientation === 'vertical' && 'orientation="vertical"',
      args.lineStyle === 'dotted' && 'lineStyle="dotted"',
      args.content !== 'none' && `contentPosition="${args.position}"`,
    ].filter(Boolean)
    return `<Divider ${attributes.join(' ')}>…</Divider>`
  },
  examples: [
    example('horizontal', 'solid', 'center', 'none'),
    example('horizontal', 'dotted', 'center', 'none'),
    example('horizontal', 'solid', 'left', 'text'),
    example('horizontal', 'dotted', 'center', 'text'),
    example('horizontal', 'solid', 'right', 'text'),
    example('horizontal', 'solid', 'center', 'icon and text'),
    example('horizontal', 'solid', 'center', 'icon'),
    example('horizontal', 'solid', 'center', 'action'),
    example('vertical', 'solid', 'center', 'none'),
    example('vertical', 'dotted', 'top', 'text'),
    example('vertical', 'solid', 'center', 'text'),
    example('vertical', 'solid', 'bottom', 'text'),
  ],
}
