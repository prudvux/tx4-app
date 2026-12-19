import { useState } from 'react'
import { Button } from '@/components/Button'
import {
  Card,
  CardFooter,
  CardHeader,
  CardImage,
  CardStatus,
  CardTag,
  CardToolbar,
} from '@/components/Card'
import { Icon } from '@/components/Icon'
import type { Story } from './story'

// A plain grey picture stands in for a machine photo.
const picture =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#d8dce0"/><rect x="170" y="40" width="60" height="220" fill="#9aa1a8"/><rect x="120" y="240" width="160" height="20" fill="#7c848b"/></svg>',
  )

function Demo({
  direction,
  selected,
  dimmed,
  selectable,
  strip,
  log,
}: {
  direction: 'vertical' | 'left-horizontal' | 'right-horizontal'
  selected: boolean
  dimmed: boolean
  selectable: boolean
  strip: boolean
  log: (message: string) => void
}) {
  const [on, setOn] = useState(selected)
  const [prev, setPrev] = useState(selected)
  if (prev !== selected) {
    setPrev(selected)
    setOn(selected)
  }
  const horizontal = direction !== 'vertical'
  return (
    <div style={{ width: horizontal ? 750 : 304 }}>
      <Card
        direction={direction}
        colorStrip={strip}
        selected={on}
        dimmed={dimmed}
        select={
          selectable
            ? {
                label: 'Select Compression Test System',
                onSelect: () => {
                  setOn(!on)
                  log('select')
                },
              }
            : undefined
        }
        media={<CardImage alt="Compression test system" src={picture} />}
        header={
          <CardHeader
            title="Headline"
            subtitle="Subhead"
            icon={<Icon name="arrows/chevron-down" size="large" />}
            actions={<Icon name="arrows/chevron-down" size="large" />}
          />
        }
        footer={
          <CardFooter
            metadata={
              <>
                <span>Metadata</span>
                <span>Due by 04/22</span>
              </>
            }
            actions={
              <>
                <Button
                  severity="secondary"
                  size="small"
                  onClick={() => log('cancel')}
                >
                  Button
                </Button>
                <Button size="small" onClick={() => log('primary')}>
                  Button
                </Button>
              </>
            }
          />
        }
      >
        <CardToolbar style={{ padding: 0 }}>
          <CardTag>Tag</CardTag>
          <CardTag selected>Tag</CardTag>
          <CardStatus>Active</CardStatus>
        </CardToolbar>
        {!horizontal && (
          <CardImage
            alt="Compression test system"
            src={picture}
            aspectRatio="16:9"
          />
        )}
        <span>DIN 50106, 11/2016 Compression tests on metallic materials</span>
      </Card>
    </div>
  )
}

export const cardStory: Story = {
  name: 'Card',
  description: 'Container with header, content, footer and optional media.',
  wide: true,
  controls: {
    direction: {
      type: 'select',
      initial: 'vertical',
      options: ['vertical', 'left-horizontal', 'right-horizontal'],
    },
    selectable: { type: 'boolean', initial: true },
    selected: { type: 'boolean', initial: false },
    dimmed: { type: 'boolean', initial: false },
    colorStrip: { type: 'boolean', initial: true },
  },
  render: (args, log) => (
    <Demo
      direction={
        args.direction === 'left-horizontal' ||
        args.direction === 'right-horizontal'
          ? args.direction
          : 'vertical'
      }
      selected={Boolean(args.selected)}
      dimmed={Boolean(args.dimmed)}
      selectable={Boolean(args.selectable)}
      strip={Boolean(args.colorStrip)}
      log={log}
    />
  ),
  code: (args) =>
    `<Card${args.direction === 'vertical' ? '' : ` direction="${args.direction}"`}${args.selected ? ' selected' : ''}${args.dimmed ? ' dimmed' : ''}${args.selectable ? ' select={{ label: "Select", onSelect }}' : ''}\n  header={<CardHeader title="Headline" subtitle="Subhead" />}\n  footer={<CardFooter metadata="Metadata" actions={<Button size="small">Open</Button>} />}\n>\n  Content\n</Card>`,
  examples: [
    {
      name: 'default',
      args: {
        direction: 'vertical',
        selectable: true,
        selected: false,
        dimmed: false,
        colorStrip: true,
      },
    },
    {
      name: 'selected',
      args: {
        direction: 'vertical',
        selectable: true,
        selected: true,
        dimmed: false,
        colorStrip: true,
      },
    },
    {
      name: 'dimmed',
      args: {
        direction: 'vertical',
        selectable: true,
        selected: false,
        dimmed: true,
        colorStrip: true,
      },
    },
    {
      name: 'left horizontal',
      args: {
        direction: 'left-horizontal',
        selectable: true,
        selected: false,
        dimmed: false,
        colorStrip: true,
      },
    },
    {
      name: 'right horizontal selected',
      args: {
        direction: 'right-horizontal',
        selectable: true,
        selected: true,
        dimmed: false,
        colorStrip: true,
      },
    },
  ],
}
