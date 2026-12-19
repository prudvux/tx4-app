import { Accordion } from '@/components/Accordion'
import { Select } from '@/components/Select'
import { Toggle } from '@/components/Toggle'
import type { Story } from './story'

const content =
  'Persistence is an implementation decision and may be managed by the containing group or application state.'

// Fields as they sit under a divided header: a label, its control and a line.
const row = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
  padding: '8px 16px',
  minHeight: 48,
  borderBottom: '1px solid var(--colour-neutral-200)',
}
const settings = (
  <>
    <div style={row}>
      <span>Edge Detection Sensitivity</span>
      <div style={{ width: 150 }}>
        <Select
          aria-label="Edge Detection Sensitivity"
          options={[
            { value: 'high', label: 'High' },
            { value: 'low', label: 'Low' },
          ]}
          defaultValue="high"
        />
      </div>
    </div>
    <div style={row}>
      <span>Image Filtering</span>
      <Toggle aria-label="Image Filtering" defaultChecked />
    </div>
  </>
)

export const accordionStory: Story = {
  name: 'Accordion',
  description: 'A header that shows or hides more content.',
  wide: true,
  controls: {
    variant: {
      type: 'select',
      initial: 'filled',
      options: ['filled', 'divided'],
    },
    header: { type: 'text', initial: 'Header' },
    subheading: { type: 'text', initial: 'Subheading' },
    disabled: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Accordion
      key={String(args.variant)}
      variant={args.variant === 'divided' ? 'divided' : 'filled'}
      header={String(args.header)}
      subheading={String(args.subheading)}
      disabled={Boolean(args.disabled)}
      defaultOpen={Boolean(args.open)}
      onOpenChange={(open) => log(`onOpenChange ${open}`)}
    >
      {args.variant === 'divided' ? settings : content}
    </Accordion>
  ),
  code: (args) => {
    const attributes = [
      args.variant === 'divided' && 'variant="divided"',
      `header="${args.header}"`,
      args.subheading && `subheading="${args.subheading}"`,
      args.disabled && 'disabled',
    ].filter(Boolean)
    return `<Accordion ${attributes.join(' ')}>…</Accordion>`
  },
  examples: [
    ['closed', false, false, 'Subheading'],
    ['open', true, false, 'Subheading'],
    ['disabled', false, true, 'Subheading'],
    ['no subheading', false, false, ''],
  ]
    .map(([name, open, disabled, subheading]) => ({
      name: String(name),
      args: {
        variant: 'filled',
        header: 'Header',
        subheading,
        open,
        disabled,
      },
    }))
    .concat(
      [false, true].map((open) => ({
        name: open ? 'divided, open' : 'divided, closed',
        args: {
          variant: 'divided',
          header: 'Advanced Tracking Parameters',
          subheading: '',
          open,
          disabled: false,
        },
      })),
    ),
}
