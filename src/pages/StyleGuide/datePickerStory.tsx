import { DatePicker, type DatePickerView } from '@/components/DatePicker'
import type { Args, Story } from './story'

const d = (month: number, date: number) => new Date(2026, month - 1, date)

const presets = [
  {
    label: 'Last week',
    description: '11 Sep - 18 Sep',
    range: { start: d(9, 11), end: d(9, 18) },
  },
  {
    label: 'Last month',
    description: 'August 2026',
    range: { start: d(8, 1), end: d(8, 31) },
  },
  {
    label: 'Last quarter',
    description: 'April-June 2026',
    range: { start: d(4, 1), end: d(6, 30) },
  },
]

function render(args: Args, log: (message: string) => void) {
  const view = args.view as DatePickerView
  const onCancel = () => log('onCancel')
  return args.mode === 'range' ? (
    <DatePicker
      key="range"
      mode="range"
      presets={presets}
      defaultValue={{ start: d(9, 16), end: d(9, 30) }}
      onConfirm={({ start, end }) =>
        log(`onConfirm ${start.toDateString()} - ${end.toDateString()}`)
      }
      onCancel={onCancel}
    />
  ) : (
    <DatePicker
      key={view}
      defaultView={view}
      defaultValue={d(9, 16)}
      onConfirm={(value) => log(`onConfirm ${value.toDateString()}`)}
      onCancel={onCancel}
    />
  )
}

export const datePickerStory: Story = {
  name: 'Date picker',
  description: 'Choose a day or a range of days.',
  wide: true,
  controls: {
    mode: { type: 'select', initial: 'single', options: ['single', 'range'] },
  },
  render,
  code: (args) =>
    args.mode === 'range'
      ? '<DatePicker mode="range" presets={presets} onConfirm={setRange} />'
      : '<DatePicker onConfirm={setDate} />',
  examples: [
    ['calendar', 'single', 'calendar'],
    ['range', 'range', 'calendar'],
    ['month', 'single', 'month'],
    ['year', 'single', 'year'],
  ].map(([name, mode, view]) => ({ name, args: { mode, view } })),
}
