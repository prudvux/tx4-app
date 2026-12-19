import { useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { Rotator } from '@/components/Rotator'
import { Tag } from '@/components/Tag'
import clipOn from './images/clip-on-xtensometer.png'
import videoXtens from './images/videoxtens.png'
import type { Story } from './story'

function Demo({
  start,
  crop,
  log,
}: {
  start: number
  crop: boolean
  log: (message: string) => void
}) {
  const items = [
    {
      id: 'vx2',
      title: 'VideoXtens 2',
      subtitle: 'VideoXtens01 • SN 243509',
      image: videoXtens,
      status: (
        <Tag color="green" icon={<Icon name="general/link" />}>
          Linked
        </Tag>
      ),
    },
    {
      id: 'vx120',
      title: 'VideoXtens 2-120 HP',
      subtitle: 'VideoXtens01 • SN 243508',
      image: videoXtens,
      status: (
        <Tag icon={<Icon name="symbols/exclamation-triangle" />}>
          In use • Calibration expiring
        </Tag>
      ),
    },
    {
      id: 'clip',
      title: 'Clip-On Xtensometer',
      subtitle: 'MakroXtens II • SN 243506',
      image: clipOn,
      status: (
        <Button severity="secondary" onClick={() => log('Link')}>
          Link
        </Button>
      ),
    },
  ]
  const [active, setActive] = useState(start)

  return (
    <div style={{ width: '100%', height: 760 }}>
      <Rotator
        aria-label="Extensometers"
        items={items}
        activeIndex={active}
        crop={crop}
        onIndexChange={(index) => {
          setActive(index)
          log(`onIndexChange(${index})`)
        }}
      />
    </div>
  )
}

export const rotatorStory: Story = {
  name: 'Rotator',
  description:
    'Choose a device on a dial. Click a dot or a faded card, swipe, or use the arrow keys on a dot.',
  wide: true,
  controls: {
    start: { type: 'select', options: ['1', '2', '3'], initial: '2' },
    crop: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Demo
      key={String(args.start)}
      start={Number(args.start) - 1}
      crop={Boolean(args.crop)}
      log={log}
    />
  ),
  code: (args) =>
    `<Rotator aria-label="Extensometers" items={items} defaultIndex={${Number(args.start) - 1}}${args.crop ? ' crop' : ''} />`,
  examples: [],
}
