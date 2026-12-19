import { useState } from 'react'
import { AppShell } from '@/components/AppShell'
import { Breadcrumb } from '@/components/Breadcrumb'
import {
  Header,
  HeaderAvatar,
  HeaderDivider,
  HeaderIconButton,
} from '@/components/Header'
import { StatusIndicator } from '@/components/StatusIndicator'
import {
  SideNavigation,
  SideNavigationItem,
  SideNavigationSubItem,
} from '@/components/SideNavigation'
import type { Story } from './story'

function Demo({ nav }: { nav: string }) {
  const [collapsed, setCollapsed] = useState(nav === 'collapsed')
  const [prev, setPrev] = useState(nav)
  if (prev !== nav) {
    setPrev(nav)
    setCollapsed(nav === 'collapsed')
  }
  const crumbs = [{ label: 'Level' }, { label: 'Level' }, { label: 'Level' }]
  return (
    <div style={{ height: 640 }}>
      <AppShell
        contentLabel="Page"
        header={
          <Header type="type-1" breadcrumb={<Breadcrumb items={crumbs} />}>
            <StatusIndicator status="warning" label="System warning" />
            <HeaderDivider />
            <HeaderIconButton icon="documents/search" aria-label="Search" />
            <HeaderIconButton icon="misc/bell" aria-label="Notifications" />
            <HeaderIconButton icon="system/settings" aria-label="Settings" />
            <HeaderDivider />
            <HeaderAvatar initials="RS" aria-label="Account" />
          </Header>
        }
        navigation={
          nav === 'none' ? undefined : (
            <SideNavigation
              collapsed={collapsed}
              onCollapsedChange={setCollapsed}
            >
              <SideNavigationItem
                icon="navigation/testing-system"
                label="Testing System"
                selected
                defaultOpen
              >
                <SideNavigationSubItem label="System configuration" />
                <SideNavigationSubItem label="testXpert Storage" />
                <SideNavigationSubItem label="Set paths" />
                <SideNavigationSubItem label="Printer setup" last />
              </SideNavigationItem>
              <SideNavigationItem
                icon="navigation/user-permisson"
                label="User & Permission"
              >
                <SideNavigationSubItem label="Users" last />
              </SideNavigationItem>
              <SideNavigationItem
                icon="navigation/data-exchange"
                label="Data Exchange"
                href="#"
              />
              <SideNavigationItem
                icon="navigation/help-system-info"
                label="Help & System Info"
                href="#"
              />
            </SideNavigation>
          )
        }
      >
        Content
      </AppShell>
    </div>
  )
}

export const appShellStory: Story = {
  name: 'App shell',
  description: 'Header, side navigation and content body.',
  wide: true,
  controls: {
    sideNav: {
      type: 'select',
      initial: 'expanded',
      options: ['expanded', 'collapsed', 'none'],
    },
  },
  render: (args) => <Demo nav={String(args.sideNav)} />,
  code: (args) =>
    `<AppShell header={<Header type="type-1" />}${args.sideNav === 'none' ? '' : `\n  navigation={<SideNavigation${args.sideNav === 'collapsed' ? ' defaultCollapsed' : ''}>…</SideNavigation>}`}>\n  Page content\n</AppShell>`,
  examples: [
    { name: 'expanded', args: { sideNav: 'expanded' } },
    { name: 'collapsed', args: { sideNav: 'collapsed' } },
    { name: 'no side nav', args: { sideNav: 'none' } },
  ],
}
