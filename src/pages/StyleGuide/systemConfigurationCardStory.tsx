import {
  SystemConfigurationCard,
  type ConfigurationHighlight,
} from '@/components/SystemConfigurationCard'
import type { Args, Story } from './story'

const extensometers = [
  'none',
  'clipOnExtensometer',
  'makroXtens',
  'videoXtens',
] as const

const highlights = [
  'auto',
  'testArea',
  'loadCell',
  'specimen',
  'upperGrip',
  'lowerGrip',
  'crosshead',
  'controlPanel',
  'remoteControl',
]

const titles = {
  none: 'Standard Vertical Tensile Testing Setup',
  clipOnExtensometer: 'ZW1050 Mechanical Grip Testing Setup',
  makroXtens: 'ZW1050 Standard Material Testing Setup',
  videoXtens: 'ISO 527-2 Plastics Tensile (10 kN)',
}

function render(args: Args, log: (message: string) => void) {
  const extensometer =
    extensometers.find((e) => e === args.extensometer) ?? 'none'
  const highlight =
    !args.highlight || args.highlight === 'auto'
      ? undefined
      : (args.highlight as ConfigurationHighlight)
  return (
    <div style={{ width: 332 }}>
      <SystemConfigurationCard
        title={
          highlight === 'loadCell'
            ? 'My Tensile Testing Machine Setup 10kN'
            : titles[extensometer]
        }
        date="27 Nov 2026, 14:27"
        author="Rene Steiger"
        fmax="10 kN"
        calibratedRange="1-10kN"
        extensometer={extensometer}
        highlight={highlight}
        onOpen={() => log('open')}
        onMore={() => log('more')}
      />
    </div>
  )
}

export const systemConfigurationCardStory: Story = {
  name: 'System configuration card',
  description:
    'A saved system configuration, pictured by the part of the machine that sets it apart.',
  controls: {
    extensometer: {
      type: 'select',
      initial: 'none',
      options: [...extensometers],
    },
    highlight: { type: 'select', initial: 'auto', options: highlights },
  },
  render,
  code: (args) =>
    `<SystemConfigurationCard\n  title="…"\n  date="27 Nov 2026, 14:27"\n  author="Rene Steiger"\n  fmax="10 kN"\n  calibratedRange="1-10kN"${args.extensometer === 'none' ? '' : `\n  extensometer="${args.extensometer}"`}${args.highlight === 'auto' ? '' : `\n  highlight="${args.highlight}"`}\n  onOpen={open}\n  onMore={showMenu}\n/>`,
  examples: [
    { name: 'test area', args: { extensometer: 'none' } },
    { name: 'clip-on', args: { extensometer: 'clipOnExtensometer' } },
    { name: 'makroXtens', args: { extensometer: 'makroXtens' } },
    { name: 'videoXtens', args: { extensometer: 'videoXtens' } },
    { name: 'load cell', args: { highlight: 'loadCell' } },
  ],
}
