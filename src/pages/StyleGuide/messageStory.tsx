import { Message, type MessageSeverity } from '@/components/Message'
import type { Story } from './story'

const severities = ['info', 'alert', 'error', 'success']

const samples: Record<MessageSeverity, [string, string]> = {
  info: ['New method version available', 'Version 4 can be used from today.'],
  alert: [
    'Calibration expires in 21 days',
    'Valid for this test.\nRecalibrate before 21st October 2026 to stay compliant.',
  ],
  error: ['Results could not be saved', 'Check the connection and try again.'],
  success: ['Method saved', 'It is ready for the next test run.'],
}

export const messageStory: Story = {
  name: 'Message',
  description:
    'An inline message about what is next to it, in info, alert, error and success. It fills the width it is given.',
  wide: true,
  controls: {
    severity: { type: 'select', initial: 'alert', options: severities },
    title: { type: 'text', initial: '' },
    text: { type: 'text', initial: '' },
    closable: { type: 'boolean', initial: false },
  },
  render: (args, log) => {
    const severity = (
      severities.includes(String(args.severity)) ? args.severity : 'info'
    ) as MessageSeverity
    const [title, text] = samples[severity]
    return (
      <div style={{ width: 414, maxWidth: '100%' }}>
        <Message
          severity={severity}
          title={String(args.title) || title}
          onClose={args.closable ? () => log('onClose') : undefined}
        >
          {String(args.text) || text}
        </Message>
      </div>
    )
  },
  code: (args) =>
    `<Message severity="${args.severity}" title="${args.title || samples[args.severity as MessageSeverity][0]}"${args.closable ? ' onClose={dismiss}' : ''}>…</Message>`,
  examples: [
    { name: 'Info', args: { severity: 'info' } },
    { name: 'Alert', args: { severity: 'alert' } },
    { name: 'Error', args: { severity: 'error' } },
    { name: 'Success', args: { severity: 'success' } },
    { name: 'Closable', args: { severity: 'info', closable: true } },
  ].map((e) => ({
    ...e,
    args: { title: '', text: '', closable: false, ...e.args },
  })),
}
