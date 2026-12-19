import { TestCard, type TestType } from '@/components/TestCard'
import type { Story } from './story'

const titles: Record<TestType, string> = {
  tensile: 'Tensile tests on plastic materials',
  compression: 'Compression tests on plastic materials',
  flexure: 'Flexure tests on plastic materials',
}

const standards: Record<TestType, string> = {
  tensile: 'ISO 527-2 (2019)',
  compression: 'ISO 604 (2002)',
  flexure: 'ISO 178 (2019)',
}

function Demo({
  variant,
  testType,
  source,
  locked,
  log,
}: {
  variant: string
  testType: TestType
  source: string
  locked: boolean
  log: (message: string) => void
}) {
  const actions = {
    testType,
    locked,
    onOpen: () => log('open'),
    onMore: () => log('more'),
  }
  return (
    <div style={{ width: 300 }}>
      {variant === 'add' ? (
        <TestCard
          variant="add"
          title="Create New Test Series"
          description="Create a test series and run tests using an existing test program."
          onClick={() => log('create')}
        />
      ) : variant === 'series' ? (
        <TestCard
          {...actions}
          variant="series"
          title={`${titles[testType].split(' ')[0]} Tests_261108_${standards[testType]}`}
          date="Yesterday, 16:25"
          author="You"
          specimenCount={4}
        />
      ) : source === 'zwickroell' ? (
        <TestCard
          {...actions}
          variant="program"
          source="zwickroell"
          title={titles[testType]}
          standard={standards[testType]}
        />
      ) : (
        <TestCard
          {...actions}
          variant="program"
          title={titles[testType]}
          standard={standards[testType]}
          date="15 Nov, 10:42"
          author="R. Steiger"
        />
      )}
    </div>
  )
}

const testTypes: TestType[] = ['tensile', 'compression', 'flexure']

export const testCardStory: Story = {
  name: 'Test card',
  description:
    'Add, test series and test program cards, with a picture for the kind of test.',
  controls: {
    variant: {
      type: 'select',
      initial: 'series',
      options: ['add', 'series', 'program'],
    },
    testType: { type: 'select', initial: 'tensile', options: testTypes },
    source: {
      type: 'select',
      initial: 'user',
      options: ['user', 'zwickroell'],
    },
    locked: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Demo
      variant={String(args.variant)}
      testType={testTypes.find((t) => t === args.testType) ?? 'tensile'}
      source={String(args.source)}
      locked={Boolean(args.locked)}
      log={log}
    />
  ),
  code: (args) =>
    args.variant === 'add'
      ? '<TestCard variant="add" title="Create New Test Series" description="…" onClick={create} />'
      : `<TestCard\n  variant="${args.variant}"\n  testType="${args.testType}"${args.variant === 'program' && args.source === 'zwickroell' ? '\n  source="zwickroell"' : ''}${args.locked ? '\n  locked' : ''}\n  title="…"\n  ${args.variant === 'series' ? 'date="…" author="You" specimenCount={4}' : 'standard="ISO 527-2 (2019)"'}\n  onOpen={open}\n  onMore={showMenu}\n/>`,
  examples: [
    { name: 'add', args: { variant: 'add' } },
    { name: 'series', args: { variant: 'series', testType: 'tensile' } },
    { name: 'program', args: { variant: 'program', testType: 'tensile' } },
    {
      name: 'ZwickRoell',
      args: {
        variant: 'program',
        testType: 'compression',
        source: 'zwickroell',
        locked: true,
      },
    },
    {
      name: 'compression series',
      args: { variant: 'series', testType: 'compression' },
    },
    {
      name: 'flexure program',
      args: { variant: 'program', testType: 'flexure' },
    },
  ],
}
