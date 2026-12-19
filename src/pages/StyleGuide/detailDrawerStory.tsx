import { useState } from 'react'
import { Button } from '@/components/Button'
import { DetailDrawer } from '@/components/DetailDrawer'
import { Icon } from '@/components/Icon'
import type { Story } from './story'

type Size = 'small' | 'medium' | 'large'

const chevron = <Icon name="arrows/chevron-right" size="small" />
const rows = Array.from({ length: 24 }, (_, i) => `Measurement ${i + 1}`)

function Demo({
  variant,
  size,
  title,
  description,
  footer,
  log,
}: {
  variant: 'inline' | 'overlay'
  size: Size
  title: string
  description: string
  footer: boolean
  log: (message: string) => void
}) {
  const [open, setOpen] = useState(variant === 'inline')
  const [configuring, setConfiguring] = useState(false)
  const shared = {
    open,
    title: configuring ? 'Configure' : title,
    description,
    onClose: () => {
      log('onClose')
      setOpen(false)
      setConfiguring(false)
    },
    onBack: configuring ? () => setConfiguring(false) : undefined,
    metadata: footer ? (
      <>
        <span>Metadata</span>
        <span>Due by 04/22</span>
      </>
    ) : undefined,
    actions: footer ? (
      <>
        <Button
          severity="secondary"
          size="small"
          leftIcon={chevron}
          rightIcon={chevron}
          onClick={() => setConfiguring(true)}
        >
          Configure
        </Button>
        <Button
          size="small"
          leftIcon={chevron}
          rightIcon={chevron}
          onClick={() => log('save')}
        >
          Save
        </Button>
      </>
    ) : undefined,
    children: rows.map((row) => <p key={row}>{row}</p>),
  }

  const trigger = (
    <Button onClick={() => setOpen(true)} aria-expanded={open}>
      Open drawer
    </Button>
  )

  if (variant === 'overlay') {
    return (
      <>
        {trigger}
        <DetailDrawer {...shared} variant="overlay" size={size} />
      </>
    )
  }
  return (
    <div style={{ display: 'flex', width: '100%', height: 480 }}>
      <div style={{ flex: 1, minWidth: 0 }}>{trigger}</div>
      <DetailDrawer {...shared} size={size === 'large' ? 'medium' : size} />
    </div>
  )
}

export const detailDrawerStory: Story = {
  name: 'Detail Drawer',
  description:
    "A side panel for one object's details or a focused task, with a fixed header and footer around a scrolling body. Inline sits beside the page; overlay is modal. Configure shows the Back button.",
  wide: true,
  controls: {
    variant: {
      type: 'select',
      initial: 'inline',
      options: ['inline', 'overlay'],
    },
    size: {
      type: 'select',
      initial: 'small',
      options: ['small', 'medium', 'large'],
    },
    title: { type: 'text', initial: 'Drawer Title' },
    description: { type: 'text', initial: 'Optional description' },
    footer: { type: 'boolean', initial: true },
  },
  render: (args, log) => (
    <Demo
      key={String(args.variant)}
      variant={args.variant === 'overlay' ? 'overlay' : 'inline'}
      size={
        args.size === 'medium' || args.size === 'large' ? args.size : 'small'
      }
      title={String(args.title)}
      description={String(args.description)}
      footer={Boolean(args.footer)}
      log={log}
    />
  ),
  code: (args) =>
    `<DetailDrawer variant="${args.variant}" size="${args.size}" open={open} onClose={close} title="${args.title}" description="${args.description}"${args.footer ? ' metadata={metadata} actions={buttons}' : ''}>{content}</DetailDrawer>`,
  examples: [
    { name: 'Inline, small', args: { variant: 'inline', size: 'small' } },
    { name: 'Overlay, small', args: { variant: 'overlay', size: 'small' } },
    { name: 'Overlay, medium', args: { variant: 'overlay', size: 'medium' } },
    { name: 'Overlay, large', args: { variant: 'overlay', size: 'large' } },
  ].map((e) => ({
    ...e,
    args: {
      title: 'Drawer Title',
      description: 'Optional description',
      footer: true,
      ...e.args,
    },
  })),
}
