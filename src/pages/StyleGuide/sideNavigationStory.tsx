import { useState } from 'react'
import {
  SideNavigation,
  SideNavigationItem,
  SideNavigationSubItem,
} from '@/components/SideNavigation'
import type { Story } from './story'

function Demo({
  collapsed,
  log,
}: {
  collapsed: boolean
  log: (message: string) => void
}) {
  const [current, setCurrent] = useState('storage')
  const [state, setState] = useState(collapsed)
  const [prev, setPrev] = useState(collapsed)
  if (prev !== collapsed) {
    setPrev(collapsed)
    setState(collapsed)
  }
  const sub = (id: string, label: string, last = false) => (
    <SideNavigationSubItem
      key={id}
      label={label}
      last={last}
      selected={current === id}
      onClick={() => {
        setCurrent(id)
        log(`open ${label}`)
      }}
    />
  )
  const top = (
    id: string,
    icon: Parameters<typeof SideNavigationItem>[0]['icon'],
    label: string,
  ) => (
    <SideNavigationItem
      icon={icon}
      label={label}
      selected={current === id}
      onClick={() => {
        setCurrent(id)
        log(`open ${label}`)
      }}
    />
  )
  return (
    <div style={{ height: 760 }}>
      <SideNavigation
        collapsed={state}
        onCollapsedChange={(c) => {
          setState(c)
          log(c ? 'collapsed' : 'expanded')
        }}
      >
        <SideNavigationItem
          icon="navigation/testing-system"
          label="Navigation list item"
          defaultOpen
        >
          {sub('config', 'System configuration')}
          {sub('storage', 'testXpert Storage')}
          {sub('paths', 'Set paths')}
          {sub('printer', 'Printer setup', true)}
        </SideNavigationItem>
        {top('users', 'navigation/user-permisson', 'User Management')}
        {top(
          'audit',
          'navigation/tracebility-audit-trail',
          'Traceability & Audit Trail',
        )}
        {top(
          'editor',
          'navigation/editor-configuration',
          'Editor & Configuration',
        )}
        {top('exchange', 'navigation/data-exchange', 'Data Exchange')}
        {top(
          'lang',
          'navigation/language-localization',
          'Language & Localization',
        )}
        {top('help', 'navigation/help-system-info', 'Help & System Info')}
        {top('digital', 'navigation/digital-services', 'Digital Services')}
      </SideNavigation>
    </div>
  )
}

export const sideNavigationStory: Story = {
  name: 'Side Navigation',
  description: 'Left navigation, expanded or collapsed to icons.',
  wide: true,
  controls: { collapsed: { type: 'boolean', initial: false } },
  render: (args, log) => <Demo collapsed={Boolean(args.collapsed)} log={log} />,
  code: (args) =>
    `<SideNavigation${args.collapsed ? ' defaultCollapsed' : ''}>\n  <SideNavigationItem icon="navigation/testing-system" label="Testing" defaultOpen>\n    <SideNavigationSubItem label="Printer setup" last />\n  </SideNavigationItem>\n  <SideNavigationItem icon="navigation/user-permisson" label="Users" href="/users" />\n</SideNavigation>`,
  examples: [
    { name: 'expanded', args: { collapsed: false } },
    { name: 'collapsed', args: { collapsed: true } },
  ],
}
