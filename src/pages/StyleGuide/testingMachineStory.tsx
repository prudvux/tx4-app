import {
  TestingMachine,
  type Extensometer,
  type PartState,
} from '@/components/TestingMachine'
import type { PartView } from '@/components/PartViewer'
import type { Control, Story } from './story'

const parts = {
  specimen: ['linked', 'unlinked', 'absent'],
  loadCell: ['linked', 'unlinked', 'absent'],
  extensometer: ['clipOnExtensometer', 'makroXtens', 'videoXtens', 'none'],
  extensometerState: ['linked', 'unlinked'],
}

const select = (initial: string, options: string[]): Control => ({
  type: 'select',
  initial,
  options,
})

export const testingMachineStory: Story = {
  name: 'Testing machine',
  description:
    'The assembled universal testing machine. Optional parts can be linked, unlinked or left off; one extensometer at most.',
  wide: true,
  controls: {
    ...Object.fromEntries(
      Object.entries(parts).map(([id, options]) => [
        id,
        select(options[0], options),
      ]),
    ),
    view: select('front', ['front', 'iso', 'side']),
  },
  render: (args, log) => (
    <TestingMachine
      specimen={args.specimen as PartState}
      loadCell={args.loadCell as PartState}
      extensometer={args.extensometer as Extensometer | 'none'}
      extensometerState={args.extensometerState as 'linked' | 'unlinked'}
      view={args.view as PartView}
      onUnlinkedClick={(part) => log(`onUnlinkedClick "${part}"`)}
    />
  ),
  code: (args) =>
    [
      '<TestingMachine',
      ...Object.keys(parts).map((id) => `${id}="${args[id]}"`),
      '/>',
    ].join(' '),
  examples: [],
}
