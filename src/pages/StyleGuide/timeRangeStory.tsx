import { TimeRange, type TimeRangeType } from '@/components/TimeRange'
import type { Story } from './story'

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
]

const filled = {
  start: { date: d(9, 16), time: '09:30:00' },
  end: { date: d(9, 23), time: '18:45:00' },
}

const types = ['date', 'time', 'datetime', 'single-date', 'single-time']

export const timeRangeStory: Story = {
  name: 'Time range',
  description: 'Fields for a start and end date and time.',
  wide: true,
  controls: {
    type: { type: 'select', initial: 'date', options: types },
    filled: { type: 'boolean', initial: false },
    error: { type: 'boolean', initial: false },
    disabled: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <TimeRange
      key={`${args.type}-${args.filled}`}
      type={args.type as TimeRangeType}
      defaultValue={args.filled ? filled : undefined}
      presets={presets}
      helperText="Choose a start and end"
      error={args.error ? 'Check the selected range' : undefined}
      disabled={Boolean(args.disabled)}
      onChange={({ start, end }) =>
        log(
          `onChange ${[start, end]
            .map((p) => `${p.date?.toDateString() ?? ''} ${p.time ?? ''}`)
            .join(' - ')}`,
        )
      }
    />
  ),
  code: (args) => `<TimeRange type="${args.type}" onChange={setRange} />`,
  examples: [
    ...types.map((type) => ({ name: type, args: { type } })),
    { name: 'filled', args: { type: 'datetime', filled: true } },
    { name: 'error', args: { type: 'date', error: true } },
    { name: 'disabled', args: { type: 'date', disabled: true } },
  ],
}
