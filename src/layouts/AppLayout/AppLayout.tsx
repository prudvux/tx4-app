import { useState, type ReactNode } from 'react'
import { AppShell } from '@/components/AppShell'
import { Breadcrumb, type BreadcrumbItem } from '@/components/Breadcrumb'
import { Button } from '@/components/Button'
import { Divider } from '@/components/Divider'
import {
  Header,
  HeaderAvatar,
  HeaderDivider,
  HeaderIconButton,
} from '@/components/Header'
import { Icon } from '@/components/Icon'
import {
  SideNavigation,
  SideNavigationItem,
  SideNavigationTooltip,
} from '@/components/SideNavigation'
import { StatusIndicator } from '@/components/StatusIndicator'
import './AppLayout.css'

export type AppLayoutProps = {
  /** Where the user is, from the top level down. */
  breadcrumb: readonly BreadcrumbItem[]
  /** Names the main landmark. */
  contentLabel: string
  defaultNavigationCollapsed?: boolean
  onCreateNew?: () => void
  children: ReactNode
}

/** The frame every screen of the app sits in: header and side navigation. */
export function AppLayout({
  breadcrumb,
  contentLabel,
  defaultNavigationCollapsed = true,
  onCreateNew,
  children,
}: AppLayoutProps) {
  const [collapsed, setCollapsed] = useState(defaultNavigationCollapsed)
  const plus = <Icon name="math/plus" />

  return (
    <AppShell
      className="app-layout"
      contentLabel={contentLabel}
      header={
        <Header type="type-1" breadcrumb={<Breadcrumb items={breadcrumb} />}>
          <StatusIndicator status="warning" label="System warning" />
          <HeaderDivider />
          <HeaderIconButton icon="system/search" aria-label="Search" />
          <HeaderIconButton icon="misc/bell" aria-label="Notifications" />
          <HeaderIconButton icon="system/settings" aria-label="Settings" />
          <HeaderDivider />
          <HeaderAvatar initials="RS" aria-label="Account" />
        </Header>
      }
      navigation={
        <SideNavigation collapsed={collapsed} onCollapsedChange={setCollapsed}>
          <li className="app-layout__create">
            {collapsed ? (
              <SideNavigationTooltip label="Create New">
                <Button
                  iconOnly
                  size="medium"
                  icon={plus}
                  aria-label="Create New"
                  onClick={onCreateNew}
                />
              </SideNavigationTooltip>
            ) : (
              <Button size="medium" leftIcon={plus} onClick={onCreateNew}>
                Create New
              </Button>
            )}
          </li>
          <SideNavigationItem icon="documents/folder-open" label="Open" />
          <li className="app-layout__divider">
            <Divider />
          </li>
          <SideNavigationItem
            icon="navigation/editor-configuration"
            label="Continue"
          />
          <SideNavigationItem
            // The large system-testing art is broken; this is the same drawing.
            icon="navigation/testing-system"
            label="System configuration"
          />
          <li className="app-layout__divider">
            <Divider />
          </li>
          {/* Their sub-pages are not designed yet. */}
          <SideNavigationItem
            icon="navigation/user-permisson"
            label="User Management"
          >
            {[]}
          </SideNavigationItem>
          <SideNavigationItem
            icon="navigation/tracebility-audit-trail"
            label="Traceability & Audit Trail"
          >
            {[]}
          </SideNavigationItem>
        </SideNavigation>
      }
    >
      {children}
    </AppShell>
  )
}
