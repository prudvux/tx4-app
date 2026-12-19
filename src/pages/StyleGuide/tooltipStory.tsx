import { Button } from '@/components/Button'
import { Tooltip, type TooltipProps } from '@/components/Tooltip'
import type { Story } from './story'

export const tooltipStory: Story = {
  name: 'Tooltip',
  description: 'A short note shown while a control is hovered or focused.',
  wide: true,
  controls: {
    text: { type: 'text', initial: 'Enter your username' },
    direction: {
      type: 'select',
      initial: 'right',
      options: ['right', 'left', 'down', 'up'],
    },
  },
  render: (args) => (
    // Room around the button for the tooltip, on whichever side it opens.
    <div
      style={{
        padding: '56px 170px',
        textAlign: 'center',
        whiteSpace: 'nowrap',
      }}
    >
      <Tooltip
        text={String(args.text)}
        direction={args.direction as TooltipProps['direction']}
        open={args.open ? true : undefined}
      >
        <Button severity="secondary" size="small">
          Hover me
        </Button>
      </Tooltip>
    </div>
  ),
  code: (args) =>
    `<Tooltip text="${args.text}" direction="${args.direction}">\n  <Button>Hover me</Button>\n</Tooltip>`,
  examples: ['right', 'left', 'down', 'up'].map((direction) => ({
    name: direction,
    args: { text: 'Enter your username', direction, open: true },
  })),
}
