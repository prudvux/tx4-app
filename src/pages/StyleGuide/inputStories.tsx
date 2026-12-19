import { Icon } from '@/components/Icon'
import { InputText, Textarea } from '@/components/InputText'
import type { Args, Control, Story } from './story'

const text = (args: Args, key: string) => String(args[key] ?? '')

const shared: Record<string, Control> = {
  corner: { type: 'select', initial: 'default', options: ['default', 'sharp'] },
  label: { type: 'text', initial: 'Label' },
  placeholder: { type: 'text', initial: 'Placeholder' },
  helperText: { type: 'text', initial: '' },
  error: { type: 'text', initial: '' },
  success: { type: 'text', initial: '' },
  required: { type: 'boolean', initial: true },
  disabled: { type: 'boolean', initial: false },
  readOnly: { type: 'boolean', initial: false },
}

const fieldProps = (args: Args, log: (event: string) => void) => ({
  ...(args.label ? { label: text(args, 'label') } : { 'aria-label': 'Field' }),
  corner: args.corner === 'sharp' ? ('sharp' as const) : ('default' as const),
  placeholder: text(args, 'placeholder'),
  helperText: text(args, 'helperText'),
  error: text(args, 'error'),
  success: text(args, 'success'),
  defaultValue: text(args, 'defaultValue'),
  required: Boolean(args.required),
  disabled: Boolean(args.disabled),
  readOnly: Boolean(args.readOnly),
  onChange: (event: { target: { value: string } }) =>
    log(`onChange "${event.target.value}"`),
})

function code(name: string, args: Args) {
  const props = Object.entries(args)
    .filter(([, value]) => value !== '' && value !== false)
    .filter(([, value]) => value !== 'normal' && value !== 'default')
    .map(([key, value]) =>
      value === true ? key : `${key}=${JSON.stringify(value)}`,
    )
  const lines = props.map((prop) =>
    prop === 'leftIcon' || prop === 'rightIcon'
      ? `${prop}={<Icon name="documents/search" />}`
      : prop.replace(/^maxLength="(\d+)"$/, 'maxLength={$1}'),
  )
  return `<${name}\n  ${lines.join('\n  ')}\n/>`
}

const states: [string, Args][] = [
  ['Default', {}],
  ['With icons', { leftIcon: true, rightIcon: true }],
  ['Filled', { defaultValue: 'Value' }],
  ['Disabled', { disabled: true, helperText: 'Helper Text' }],
  ['Helper text', { helperText: 'Helper Text' }],
  ['Error', { error: 'Enter a valid email' }],
  ['Success', { success: 'Email verified', defaultValue: 'name@example.com' }],
]

const examples = (sizes: string[]) =>
  sizes.flatMap((size) =>
    (['default', 'sharp'] as const).flatMap((corner) =>
      states.map(([state, extra]) => ({
        name: [state, size, corner].filter(Boolean).join(', '),
        args: {
          size,
          corner,
          label: 'Label',
          placeholder: 'Placeholder',
          required: true,
          ...extra,
        },
      })),
    ),
  )

export const inputTextStory: Story = {
  name: 'Input text',
  description: 'A single-line text field.',
  controls: {
    size: { type: 'select', initial: 'normal', options: ['normal', 'large'] },
    ...shared,
    suffix: { type: 'text', initial: 'Unit' },
    leftIcon: { type: 'boolean', initial: false },
    rightIcon: { type: 'boolean', initial: false },
    defaultValue: { type: 'text', initial: '' },
  },
  render: (args, log) => (
    <InputText
      key={text(args, 'defaultValue')}
      {...fieldProps(args, log)}
      size={args.size === 'large' ? 'large' : 'normal'}
      suffix={text(args, 'suffix')}
      leftIcon={args.leftIcon && <Icon name="documents/search" />}
      rightIcon={args.rightIcon && <Icon name="documents/search" />}
    />
  ),
  code: (args) => code('InputText', args),
  examples: examples(['normal', 'large']),
}

export const textareaStory: Story = {
  name: 'Textarea',
  description: 'A multi-line text field that can count the characters left.',
  controls: {
    ...shared,
    label: { type: 'text', initial: 'Description' },
    placeholder: { type: 'text', initial: 'Add a description…' },
    showCount: { type: 'boolean', initial: true },
    defaultValue: { type: 'text', initial: '' },
  },
  render: (args, log) => (
    <Textarea
      key={text(args, 'defaultValue')}
      {...fieldProps(args, log)}
      leftIcon={args.leftIcon && <Icon name="documents/search" />}
      rightIcon={args.rightIcon && <Icon name="documents/search" />}
      maxLength={250}
      showCount={Boolean(args.showCount)}
    />
  ),
  code: (args) => code('Textarea', { maxLength: '250', ...args }),
  examples: examples(['']),
}
