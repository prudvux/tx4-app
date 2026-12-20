import {
  TestCard,
  testTypeLabels,
  type TestCardAppearance,
  type TestType,
} from '@/components/TestCard'
import type { Story } from './story'

const testTypes = Object.keys(testTypeLabels) as TestType[]

const titleOf = (testType: TestType) =>
  `${testTypeLabels[testType]} tests on plastic materials`

const standardOf = (testType: TestType) =>
  testType === 'flexure' ? 'ISO 527-1 (2019)' : 'ISO 527-2 (2019)'

function Demo({
  variant,
  testType,
  appearance,
  source,
  locked,
  log,
}: {
  variant: string
  testType: TestType
  appearance: TestCardAppearance
  source: string
  locked: boolean
  log: (message: string) => void
}) {
  const actions = {
    testType,
    appearance,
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
          title={`${testTypeLabels[testType]} Tests_261108_${standardOf(testType)}`}
          date="Yesterday, 16:25"
          author="You"
          specimenCount={4}
        />
      ) : source === 'zwickroell' ? (
        <TestCard
          {...actions}
          variant="program"
          source="zwickroell"
          title={titleOf(testType)}
          standard={standardOf(testType)}
        />
      ) : (
        <TestCard
          {...actions}
          variant="program"
          title={titleOf(testType)}
          standard={standardOf(testType)}
          date="15 Nov, 10:42"
          author="R. Steiger"
        />
      )}
    </div>
  )
}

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
    appearance: {
      type: 'select',
      initial: 'tinted',
      options: ['tinted', 'tagged'],
    },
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
      appearance={args.appearance === 'tagged' ? 'tagged' : 'tinted'}
      source={String(args.source)}
      locked={Boolean(args.locked)}
      log={log}
    />
  ),
  code: (args) =>
    args.variant === 'add'
      ? '<TestCard variant="add" title="Create New Test Series" description="…" onClick={create} />'
      : `<TestCard\n  variant="${args.variant}"\n  testType="${args.testType}"${args.appearance === 'tagged' ? '\n  appearance="tagged"' : ''}${args.variant === 'program' && args.source === 'zwickroell' ? '\n  source="zwickroell"' : ''}${args.locked ? '\n  locked' : ''}\n  title="…"\n  ${args.variant === 'series' ? 'date="…" author="You" specimenCount={4}' : 'standard="ISO 527-2 (2019)"'}\n  onOpen={open}\n  onMore={showMenu}\n/>`,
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
    ...(['tinted', 'tagged'] as const).flatMap((appearance) =>
      testTypes.flatMap((testType) =>
        (['program', 'series'] as const).map((variant) => ({
          name: `${testTypeLabels[testType]} ${variant}, ${appearance}`,
          args: { variant, testType, appearance },
        })),
      ),
    ),
  ],
}
