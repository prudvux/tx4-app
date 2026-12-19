import { Button } from '@/components/Button'
import { Checkbox } from '@/components/Checkbox'
import { Icon } from '@/components/Icon'
import { InputText, Textarea } from '@/components/InputText'
import { Search } from '@/components/Search'
import { StepCard } from '@/components/StepCard'
import { StepScroller, type ScrollerStep } from '@/components/StepScroller'
import type { Story } from './story'

const row = {
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  padding: '8px 16px',
  borderBottom: '1px solid var(--colour-neutral-200)',
}

const parameters = [
  'Total Spacing',
  'Initial gauge length L₀',
  'Lower soft end',
]
const methods = [
  'Simple compression test for fmax determination',
  'Din 50106 Compression test on metallic materials',
  'Din 50106 Tensile test on plastics',
  'Din 50405 Compression test on metallic materials',
  'ISO 6892 Tensile test at room temperature',
]

const steps: ScrollerStep[] = [
  {
    id: 'parameters',
    title: 'Essential Parameters',
    content: (
      <div>
        {parameters.map((name) => (
          <div key={name} style={row}>
            <span style={{ flex: 1 }}>{name}</span>
            <div style={{ width: 120 }}>
              <InputText aria-label={name} defaultValue="500" suffix="mm" />
            </div>
            <Button
              iconOnly
              severity="tertiary"
              size="small"
              aria-label={`Link ${name}`}
              icon={<Icon name="general/link" />}
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'method',
    title: 'Link Test Method',
    content: (
      <>
        <Search aria-label="Search methods" placeholder="Search" />
        {methods.map((name) => (
          <div key={name} style={{ ...row, paddingBlock: 16 }}>
            <Checkbox label={name} />
          </div>
        ))}
      </>
    ),
  },
  {
    id: 'review',
    title: 'Review & Save',
    content: (
      <div style={{ display: 'grid', gap: 16, padding: '0 16px' }}>
        <InputText label="Title" />
        <Textarea label="Description" rows={4} />
      </div>
    ),
  },
]

export const stepCardStory: Story = {
  name: 'Step Card',
  description:
    'One step on its own: a title, its content and the buttons. It grows with its content.',
  wide: true,
  controls: {
    title: { type: 'text', initial: 'Review & Save' },
    previous: { type: 'boolean', initial: true },
    nextLabel: { type: 'text', initial: 'Save' },
    nextDisabled: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <div style={{ width: 480, maxWidth: '100%' }}>
      <StepCard
        title={String(args.title)}
        onPrevious={args.previous ? () => log('onPrevious') : undefined}
        onNext={() => log('onNext')}
        nextLabel={String(args.nextLabel)}
        nextDisabled={Boolean(args.nextDisabled)}
      >
        {steps[2].content}
      </StepCard>
    </div>
  ),
  code: (args) =>
    `<StepCard title="${args.title}"${args.previous ? ' onPrevious={back}' : ''} onNext={save} nextLabel="${args.nextLabel}"${args.nextDisabled ? ' nextDisabled' : ''}>…</StepCard>`,
  examples: [],
}

export const stepScrollerStory: Story = {
  name: 'Step Scroller',
  description:
    'A short task one step at a time. Use Next and Previous, or click or swipe a faded card.',
  wide: true,
  controls: {
    start: { type: 'select', initial: '1', options: ['1', '2', '3'] },
  },
  render: (args, log) => (
    <div style={{ width: 679, maxWidth: '100%', height: 900 }}>
      <StepScroller
        key={String(args.start)}
        aria-label="New test setup"
        steps={steps}
        defaultStep={Number(args.start) - 1}
        onStepChange={(i) => log(`onStepChange ${i}`)}
        onFinish={() => log('onFinish')}
      />
    </div>
  ),
  code: () =>
    '<StepScroller aria-label="New test setup" steps={steps} onFinish={save} />',
  examples: [],
}
