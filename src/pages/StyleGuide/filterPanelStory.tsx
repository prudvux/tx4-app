import { useState } from 'react'
import { Checkbox } from '@/components/Checkbox'
import { FilterPanel } from '@/components/FilterPanel'
import { MultiSelect } from '@/components/MultiSelect'
import { RadioButton } from '@/components/RadioButton'
import { Select } from '@/components/Select'
import type { Story } from './story'

const cities = ['New York', 'San Francisco', 'Los Angeles', 'Chicago']
const options = ['Option 1', 'Option 2', 'Option 3', 'Option 4'].map((o) => ({
  value: o,
  label: o,
}))

function Demo({
  back,
  close,
  extra,
  log,
}: {
  back: boolean
  close: boolean
  extra: boolean
  log: (message: string) => void
}) {
  const [version, setVersion] = useState(0)
  return (
    <div style={{ height: 720 }}>
      <FilterPanel
        key={version}
        title="Filter Panel"
        description="Optional description"
        onBack={back ? () => log('back') : undefined}
        onClose={close ? () => log('close') : undefined}
        onClear={() => {
          setVersion(version + 1)
          log('clear all')
        }}
        onApply={() => log('apply')}
        extraAction={
          extra
            ? { label: 'Save filter', onClick: () => log('save filter') }
            : undefined
        }
      >
        <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
          <legend style={{ padding: 0, marginBottom: 7 }}>Status</legend>
          <div style={{ display: 'flex', gap: 14 }}>
            {['All', 'Open', 'Done'].map((label) => (
              <RadioButton
                key={label}
                name="status"
                size="small"
                label={label}
                defaultChecked={label === 'All'}
              />
            ))}
          </div>
        </fieldset>
        <Select
          label="Machine type"
          options={options}
          placeholder="Placeholder"
          helperText="Helper Text"
        />
        <MultiSelect
          label="Tags"
          options={options}
          placeholder="Placeholder"
          helperText="Helper Text"
        />
        <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
          <legend style={{ padding: 0, marginBottom: 7 }}>Location</legend>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {cities.map((city) => (
              <Checkbox key={city} label={city} />
            ))}
          </div>
        </fieldset>
      </FilterPanel>
    </div>
  )
}

export const filterPanelStory: Story = {
  name: 'Filter panel',
  description: 'Advanced filter panel: add any filter fields as children.',
  wide: true,
  controls: {
    back: { type: 'boolean', initial: true },
    close: { type: 'boolean', initial: true },
    extraAction: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Demo
      back={Boolean(args.back)}
      close={Boolean(args.close)}
      extra={Boolean(args.extraAction)}
      log={log}
    />
  ),
  code: (args) =>
    `<FilterPanel title="Filter Panel"${args.back ? ' onBack={back}' : ''}${args.close ? ' onClose={close}' : ''} onClear={clear} onApply={apply}${args.extraAction ? ' extraAction={{ label: "Save filter", onClick: save }}' : ''}>\n  <Select label="Machine type" options={options} />\n  <MultiSelect label="Tags" options={options} />\n</FilterPanel>`,
  examples: [
    { name: 'default', args: { back: true, close: true, extraAction: false } },
    {
      name: 'with extra action',
      args: { back: true, close: true, extraAction: true },
    },
    {
      name: 'close only',
      args: { back: false, close: true, extraAction: false },
    },
  ],
}
