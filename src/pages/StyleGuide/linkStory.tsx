import { Link, type LinkProps } from '@/components/Link'
import type { Args, Story } from './story'

const states: [string, Args][] = [
  ['Standard', {}],
  ['Visited shown', { showVisited: true }],
  ['Disabled', { disabled: true }],
  ['External', { external: true }],
]

export const linkStory: Story = {
  name: 'Link',
  description: 'Goes to another page, record or document.',
  controls: {
    size: {
      type: 'select',
      initial: 'medium',
      options: ['small', 'medium', 'large'],
    },
    text: { type: 'text', initial: 'Test report' },
    external: { type: 'boolean', initial: false },
    showVisited: { type: 'boolean', initial: false },
    truncate: { type: 'boolean', initial: false },
    disabled: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Link
      // Stays on this page so the preview can be clicked.
      href="#/design-system/link"
      size={args.size as LinkProps['size']}
      external={Boolean(args.external)}
      showVisited={Boolean(args.showVisited)}
      truncate={Boolean(args.truncate)}
      disabled={Boolean(args.disabled)}
      onClick={() => log('onClick')}
    >
      {String(args.text ?? '')}
    </Link>
  ),
  code: (args) => {
    const props = [
      'href="/report"',
      args.size !== 'medium' && `size="${args.size}"`,
      args.external && 'external',
      args.showVisited && 'showVisited',
      args.truncate && 'truncate',
      args.disabled && 'disabled',
    ].filter(Boolean)
    return `<Link ${props.join(' ')}>\n  ${args.text}\n</Link>`
  },
  examples: ['small', 'medium', 'large'].flatMap((size) =>
    states.map(([state, extra]) => ({
      name: `${state}, ${size}`,
      args: { size, text: 'Link', ...extra },
    })),
  ),
}
