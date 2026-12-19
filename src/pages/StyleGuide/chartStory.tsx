import {
  Chart,
  type ChartSize,
  type ChartState,
  type ChartType,
} from '@/components/Chart'
import type { Story } from './story'

const labelsLong = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
]
const labelsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
const datasets = [
  { label: 'Dataset 1', data: [423, 402, 226, 154, 971, 743, 24] },
  { label: 'Dataset 2', data: [437, 820, 138, 497, 245, 351, 138] },
]
const yAxis = { min: 0, max: 1000, step: 100 }
// The horizontal chart runs both ways from zero.
const sidewaysData = [
  { label: 'Dataset 1', data: [-770, -590, 320, 910, -390, -590, 490] },
  { label: 'Dataset 2', data: [770, -910, 360, 235, 410, 290, 60] },
]
const sidewaysAxis = { min: -1000, max: 1000, step: 200 }
const lineData = [
  { label: 'Dataset 1', data: [-890, -460, -680, -520, -200, -530, 0] },
  { label: 'Dataset 2', data: [-880, 930, 400, 80, -100, -340, 430] },
]
const polarLabels = [
  'Dataset 1',
  'Dataset 2',
  'Dataset 3',
  'Dataset 4',
  'Dataset 5',
  'Dataset 6',
]
const polarData = [{ label: 'Values', data: [12, 20, 4, 6, 3, 5] }]
const polarAxis = { min: 0, max: 20, step: 2 }
const types = ['bar', 'horizontal-bar', 'line', 'polar-area', 'bubble']

// Repeatable scatter of bubbles, so the story looks the same on every visit.
function scatter(count: number, seed: number) {
  let n = seed
  const next = () => {
    n = (n * 1103515245 + 12345) % 2147483648
    return n / 2147483648
  }
  return Array.from({ length: count }, () => ({
    x: Math.round(-1000 + next() * 2000),
    y: Math.round(next() * 1000),
    r: Math.round(5 + next() * next() * 30),
  }))
}
const bubbleData = [
  { label: 'Dataset 1', points: scatter(26, 7), data: [] },
  { label: 'Dataset 2', points: scatter(34, 21), data: [] },
]
const bubbleXAxis = { min: -1000, max: 1000, step: 200 }
const bubbleYAxis = { min: 0, max: 1000, step: 100 }

const states = ['ready', 'loading', 'error', 'empty', 'zero']
const sizes = ['m', 'l', 'xl']

export const chartStory: Story = {
  name: 'Chart',
  description:
    'A titled chart card. Bar, horizontal bar, line, polar area and bubble charts in sizes M, L and XL. Loading, error, empty and zero use the state components.',
  wide: true,
  controls: {
    type: { type: 'select', initial: 'bar', options: types },
    size: { type: 'select', initial: 'l', options: sizes },
    state: { type: 'select', initial: 'ready', options: states },
    title: { type: 'text', initial: 'Headline' },
    subtitle: { type: 'text', initial: 'Subhead' },
    action: { type: 'boolean', initial: true },
  },
  render: (args, log) => {
    const type = (
      types.includes(String(args.type)) ? args.type : 'bar'
    ) as ChartType
    const sideways = type === 'horizontal-bar'
    const line = type === 'line'
    const polar = type === 'polar-area'
    const bubble = type === 'bubble'
    const size = (
      sizes.includes(String(args.size)) ? args.size : 'l'
    ) as ChartSize
    const state = (
      states.includes(String(args.state)) ? args.state : 'ready'
    ) as ChartState
    return (
      <Chart
        type={type}
        size={size}
        state={state}
        title={String(args.title)}
        subtitle={String(args.subtitle)}
        labels={polar ? polarLabels : size === 'm' ? labelsShort : labelsLong}
        datasets={
          bubble
            ? bubbleData
            : polar
              ? polarData
              : sideways
                ? sidewaysData
                : line
                  ? lineData
                  : datasets
        }
        xAxis={bubble ? bubbleXAxis : undefined}
        yAxis={
          bubble
            ? bubbleYAxis
            : polar
              ? polarAxis
              : sideways || line
                ? sidewaysAxis
                : yAxis
        }
        onAction={args.action ? () => log('onAction') : undefined}
      />
    )
  },
  code: (args) =>
    `<Chart${args.type !== 'bar' ? ` type="${args.type}"` : ''} size="${args.size}" title="${args.title}" subtitle="${args.subtitle}" labels={months} datasets={datasets}${
      args.state !== 'ready' ? ` state="${args.state}"` : ''
    }${args.action ? ' onAction={open}' : ''} />`,
  examples: [
    { name: 'Size M', args: { size: 'm' } },
    { name: 'Size L', args: { size: 'l' } },
    {
      name: 'Horizontal bar, size L',
      args: { type: 'horizontal-bar', size: 'l' },
    },
    { name: 'Line, size L', args: { type: 'line', size: 'l' } },
    { name: 'Line, size M', args: { type: 'line', size: 'm' } },
    { name: 'Polar area, size L', args: { type: 'polar-area', size: 'l' } },
    { name: 'Polar area, size M', args: { type: 'polar-area', size: 'm' } },
    { name: 'Bubble, size L', args: { type: 'bubble', size: 'l' } },
    { name: 'Bubble, size M', args: { type: 'bubble', size: 'm' } },
    {
      name: 'Horizontal bar, size M',
      args: { type: 'horizontal-bar', size: 'm' },
    },
    { name: 'Loading', args: { size: 'm', state: 'loading' } },
    { name: 'Error', args: { size: 'm', state: 'error' } },
    { name: 'Empty', args: { size: 'm', state: 'empty' } },
    { name: 'Zero', args: { size: 'm', state: 'zero' } },
    { name: 'Error, size L', args: { size: 'l', state: 'error' } },
  ].map((e) => ({
    ...e,
    args: {
      type: 'bar',
      title: 'Headline',
      subtitle: 'Subhead',
      action: true,
      state: 'ready',
      ...e.args,
    },
  })),
}
