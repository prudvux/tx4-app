import { LiveValue, LiveValueRow } from '@/components/LiveValue'
import type { Story } from './story'

export const liveValueStory: Story = {
  name: 'Live value display',
  description: 'Live measurement cards: label, value and unit.',
  wide: true,
  controls: {
    label: { type: 'text', initial: 'Force' },
    value: { type: 'text', initial: '663,829' },
    unit: { type: 'text', initial: 'N' },
    status: {
      type: 'select',
      initial: 'default',
      options: ['default', 'warning', 'danger'],
    },
    cards: { type: 'select', initial: '4', options: ['3', '4', '5', '6'] },
  },
  render: (args) => {
    const status =
      args.status === 'warning' || args.status === 'danger'
        ? args.status
        : 'default'
    const others = [
      ['Grip to grip', '-420', 'NH'],
      ['Crosshead', '756.112', 'MM'],
      ['Displacement', '1003,020', 'MM'],
      ['Strain', '2,9840', '%'],
      ['Speed', '647,373', 'MM'],
    ]
    const count = Number(args.cards)
    return (
      <LiveValueRow>
        <LiveValue
          label={String(args.label)}
          value={String(args.value)}
          unit={String(args.unit)}
          status={status}
        />
        {others.slice(0, count - 1).map(([label, value, unit]) => (
          <LiveValue key={label} label={label} value={value} unit={unit} />
        ))}
      </LiveValueRow>
    )
  },
  code: (args) =>
    `<LiveValueRow>\n  <LiveValue label="${args.label}" value="${args.value}" unit="${args.unit}"${args.status === 'default' ? '' : ` status="${args.status}"`} />\n  <LiveValue label="Crosshead" value="756.112" unit="MM" />\n</LiveValueRow>`,
  examples: [
    {
      name: 'default',
      args: {
        label: 'Force',
        value: '663,829',
        unit: 'N',
        status: 'default',
        cards: '4',
      },
    },
    {
      name: 'warning',
      args: {
        label: 'Force',
        value: '746,854',
        unit: 'MM',
        status: 'warning',
        cards: '4',
      },
    },
    {
      name: 'danger',
      args: {
        label: 'Force',
        value: '757,47763',
        unit: 'NH',
        status: 'danger',
        cards: '4',
      },
    },
    {
      name: 'six cards',
      args: {
        label: 'Force',
        value: '663,829',
        unit: 'N',
        status: 'default',
        cards: '6',
      },
    },
  ],
}
