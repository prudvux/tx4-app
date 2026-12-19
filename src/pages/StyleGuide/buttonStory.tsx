import { Button, type ButtonProps } from '@/components/Button'
import { Icon } from '@/components/Icon'
import type { Args, Story } from './story'

const severities = ['primary', 'secondary', 'tertiary', 'destructive'] as const
const sizes = ['small', 'medium', 'large'] as const

const chevron = <Icon name="arrows/chevron-right" />
const cross = <Icon name="math/times" />

export const buttonStory: Story = {
  name: 'Button',
  description: 'Starts an action.',
  controls: {
    severity: {
      type: 'select',
      initial: 'primary',
      options: [...severities],
    },
    size: { type: 'select', initial: 'small', options: [...sizes] },
    text: { type: 'text', initial: 'Button' },
    leftIcon: { type: 'boolean', initial: true },
    rightIcon: { type: 'boolean', initial: true },
    iconOnly: { type: 'boolean', initial: false },
    disabled: { type: 'boolean', initial: false },
  },
  render: (args: Args, log) => {
    const text = String(args.text ?? 'Button')
    const shared = {
      severity: args.severity as ButtonProps['severity'],
      size: args.size as ButtonProps['size'],
      disabled: Boolean(args.disabled),
      onClick: () => log('onClick'),
    }
    return args.iconOnly ? (
      <Button {...shared} iconOnly icon={cross} aria-label={text || 'Close'} />
    ) : (
      <Button
        {...shared}
        leftIcon={args.leftIcon ? chevron : undefined}
        rightIcon={args.rightIcon ? chevron : undefined}
      >
        {text}
      </Button>
    )
  },
  code: (args) => {
    const props = [
      args.severity !== 'primary' && `severity="${args.severity}"`,
      args.size !== 'small' && `size="${args.size}"`,
      args.disabled && 'disabled',
    ].filter(Boolean)
    const open = ['<Button', ...props].join(' ')
    if (args.iconOnly) {
      return `${open} iconOnly icon={<Icon name="math/times" />} aria-label="${args.text}" />`
    }
    return `${open}>\n  ${args.text}\n</Button>`
  },
  examples: [false, true].flatMap((iconOnly) =>
    severities.flatMap((severity) =>
      sizes.flatMap((size) =>
        [false, true].map((disabled) => ({
          name: `${severity}, ${size}${iconOnly ? ', icon only' : ''}${disabled ? ', disabled' : ''}`,
          args: {
            severity,
            size,
            disabled,
            iconOnly,
            text: 'Button',
            leftIcon: true,
            rightIcon: true,
          },
        })),
      ),
    ),
  ),
}
