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
import { OptionsMenu } from '@/components/OptionsMenu'
import {
  SideNavigation,
  SideNavigationItem,
  SideNavigationTooltip,
} from '@/components/SideNavigation'
import { StatusIndicator } from '@/components/StatusIndicator'
import './AppLayout.css'

export type CreateOption = 'test-series' | 'test-program'

const createOptions: { id: CreateOption; label: string }[] = [
  { id: 'test-series', label: 'Create new test series' },
  { id: 'test-program', label: 'Create new test program' },
]

const collapsedKey = 'tx4.navigation-collapsed'

export type AppLayoutProps = {
  /** Where the user is, from the top level down. */
  breadcrumb: readonly BreadcrumbItem[]
  /** Names the main landmark. */
  contentLabel: string
  defaultNavigationCollapsed?: boolean
  /** The side navigation entry of this screen. */
  current?: 'continue' | 'system-configurations'
  /** A choice from the Create New menu. */
  onCreate?: (option: CreateOption) => void
  children: ReactNode
}

/** The frame every screen of the app sits in: header and side navigation. */
export function AppLayout({
  breadcrumb,
  contentLabel,
  defaultNavigationCollapsed = true,
  current,
  onCreate,
  children,
}: AppLayoutProps) {
  // Remembered, so that moving between screens does not close the navigation.
  const [collapsed, setCollapsed] = useState(() => {
    const saved = sessionStorage.getItem(collapsedKey)
    return saved === null ? defaultNavigationCollapsed : saved === 'true'
  })
  const changeCollapsed = (next: boolean) => {
    sessionStorage.setItem(collapsedKey, String(next))
    setCollapsed(next)
  }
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
        <SideNavigation
          collapsed={collapsed}
          onCollapsedChange={changeCollapsed}
        >
          <li className="app-layout__create">
            <OptionsMenu
              label="Create New"
              options={createOptions}
              onSelect={(id) => onCreate?.(id as CreateOption)}
            >
              {(trigger, open) =>
                collapsed ? (
                  <SideNavigationTooltip label="Create New" disabled={open}>
                    <Button
                      {...trigger}
                      iconOnly
                      size="medium"
                      icon={plus}
                      aria-label="Create New"
                    />
                  </SideNavigationTooltip>
                ) : (
                  <Button {...trigger} size="medium" leftIcon={plus}>
                    Create New
                  </Button>
                )
              }
            </OptionsMenu>
          </li>
          <SideNavigationItem icon="documents/folder-open" label="Open" />
          <li className="app-layout__divider">
            <Divider />
          </li>
          <SideNavigationItem
            icon="navigation/editor-configuration"
            label="Continue"
            selected={current === 'continue'}
          />
          <SideNavigationItem
            // The large system-testing art is broken; this is the same drawing.
            icon="navigation/testing-system"
            label="System configuration"
            href="#/system-configurations"
            selected={current === 'system-configurations'}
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
