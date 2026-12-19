import { Search } from '@/components/Search'
import type { Args, Story } from './story'

const text = (args: Args, key: string) => String(args[key] ?? '')

const states: [string, Args][] = [
  ['Enabled', {}],
  ['Filled', { defaultValue: 'Search value' }],
  ['Disabled', { disabled: true }],
  ['Read-only', { readOnly: true, defaultValue: 'Search value' }],
  ['Loading', { loading: true }],
  ['Error', { error: 'Enter a number', defaultValue: 'abc' }],
]

export const searchStory: Story = {
  name: 'Search',
  description:
    'A field for entering a search query. Enter searches, Escape clears.',
  controls: {
    size: { type: 'select', initial: 'normal', options: ['normal', 'large'] },
    label: { type: 'text', initial: 'Label' },
    placeholder: { type: 'text', initial: 'Search' },
    suffix: { type: 'text', initial: 'Unit' },
    error: { type: 'text', initial: '' },
    defaultValue: { type: 'text', initial: '' },
    required: { type: 'boolean', initial: true },
    disabled: { type: 'boolean', initial: false },
    readOnly: { type: 'boolean', initial: false },
    loading: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Search
      // A new default value only applies to a new input.
      key={text(args, 'defaultValue')}
      // The field needs a name even when the label is emptied.
      {...(args.label
        ? { label: text(args, 'label') }
        : { 'aria-label': 'Search' })}
      size={args.size === 'large' ? 'large' : 'normal'}
      placeholder={text(args, 'placeholder') || undefined}
      suffix={text(args, 'suffix')}
      error={text(args, 'error')}
      defaultValue={text(args, 'defaultValue')}
      required={Boolean(args.required)}
      disabled={Boolean(args.disabled)}
      readOnly={Boolean(args.readOnly)}
      loading={Boolean(args.loading)}
      onChange={(event) => log(`onChange "${event.target.value}"`)}
      onSearch={(value) => log(`onSearch "${value}"`)}
      onClear={() => log('onClear')}
    />
  ),
  code: (args) => {
    const props = Object.entries(args)
      .filter(([, value]) => value !== '' && value !== false)
      .filter(([key, value]) => !(key === 'size' && value === 'normal'))
      .filter(([key, value]) => !(key === 'placeholder' && value === 'Search'))
      .map(([key, value]) =>
        value === true ? key : `${key}=${JSON.stringify(value)}`,
      )
    if (!args.label) props.unshift('aria-label="Search"')
    return `<Search\n  ${props.join('\n  ')}\n/>`
  },
  examples: ['normal', 'large'].flatMap((size) =>
    states.map(([state, extra]) => ({
      name: `${state}, ${size}`,
      args: { size, label: 'Label', suffix: 'Unit', required: true, ...extra },
    })),
  ),
}
