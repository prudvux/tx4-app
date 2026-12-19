import { MetricCard, type MetricCardType } from '@/components/MetricCard'
import { Icon } from '@/components/Icon'
import type { Story } from './story'

const trend = [0, 3, 11, 32, 37, 33, 43, 48, 59, 54]

const samples = {
  default: {
    title: 'Machine Output',
    tag: '78% since last month',
    metadata: ['Metadata', 'Due by 2026-11-13'],
  },
  warning: {
    title: 'Machine Utilization',
    tag: '20% Overload',
    metadata: ['Metadata', 'Due by 04/22'],
  },
  critical: {
    title: 'Machine Utilisation',
    tag: '78% since last month',
    metadata: ['Metadata', 'Due by 04/22'],
  },
}

const types = ['default', 'warning', 'critical']

export const metricCardStory: Story = {
  name: 'Metric Card',
  description:
    'One key number with its status tag, trend line and a way to open the report. Built from Card, Card footer and Button; the type sets the colour of the strip, the line and the marker.',
  wide: true,
  controls: {
    type: { type: 'select', initial: 'default', options: types },
    title: { type: 'text', initial: '' },
    value: { type: 'text', initial: '2,000kw' },
    subtitle: { type: 'text', initial: 'Subtext' },
    tag: { type: 'boolean', initial: true },
    icon: { type: 'boolean', initial: true },
    chart: { type: 'boolean', initial: true },
    footer: { type: 'boolean', initial: true },
    open: { type: 'boolean', initial: true },
  },
  render: (args, log) => {
    const type = (
      types.includes(String(args.type)) ? args.type : 'default'
    ) as MetricCardType
    const sample = samples[type]
    return (
      <div style={{ width: 365 }}>
        <MetricCard
          type={type}
          title={String(args.title) || sample.title}
          value={String(args.value)}
          subtitle={String(args.subtitle)}
          tag={args.tag ? sample.tag : undefined}
          icon={
            args.icon ? (
              <Icon name="arrows/chevron-down" size="large" />
            ) : undefined
          }
          trend={args.chart ? trend : undefined}
          highlightIndex={6}
          chartLabel="Output over the last 10 days"
          onOpen={args.open ? () => log('onOpen') : undefined}
          metadata={
            args.footer ? (
              <>
                <span>{sample.metadata[0]}</span>
                <span>{sample.metadata[1]}</span>
              </>
            ) : undefined
          }
          action={
            args.footer
              ? { label: 'View report', onClick: () => log('action') }
              : undefined
          }
        />
      </div>
    )
  },
  code: (args) =>
    `<MetricCard${args.type !== 'default' ? ` type="${args.type}"` : ''} title="${args.title || 'Machine Output'}" value="${args.value}" subtitle="${args.subtitle}"${
      args.tag ? ' tag="78% since last month"' : ''
    }${args.chart ? ' trend={values} highlightIndex={6}' : ''}${
      args.open ? ' onOpen={open}' : ''
    }${args.footer ? ' metadata="Due by 2026-11-13" action={{ label: "View report", onClick: report }}' : ''} />`,
  examples: [
    { name: 'Default', args: { type: 'default' } },
    { name: 'Warning', args: { type: 'warning' } },
    { name: 'Critical', args: { type: 'critical' } },
    {
      name: 'Without chart and footer',
      args: { type: 'default', chart: false, footer: false },
    },
  ].map((e) => ({
    ...e,
    args: {
      title: '',
      value: '2,000kw',
      subtitle: 'Subtext',
      tag: true,
      icon: true,
      chart: true,
      footer: true,
      open: true,
      ...e.args,
    },
  })),
}
