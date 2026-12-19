import { Breadcrumb } from '@/components/Breadcrumb'
import { ContextSwitcher } from '@/components/ContextSwitcher'
import {
  Header,
  HeaderAvatar,
  HeaderDivider,
  HeaderIconButton,
  HeaderLanguage,
  HeaderMenuToggle,
} from '@/components/Header'
import { Icon } from '@/components/Icon'
import { StatusIndicator } from '@/components/StatusIndicator'
import type { Story } from './story'

// The logo is the first level, so the list starts below it.
const crumbs = [{ label: 'Level' }, { label: 'Level' }, { label: 'Level' }]

const products = [
  { id: 'tx', name: 'testXpert', accent: 'X' },
  { id: 'data', name: 'Test Data Management' },
  { id: 'trend', name: 'Trend Analysis' },
]

export const headerStory: Story = {
  name: 'Header',
  description: 'The global header, built from smaller parts.',
  wide: true,
  controls: {
    type: { type: 'select', initial: 'type-1', options: ['type-1', 'type-2'] },
    language: { type: 'boolean', initial: false },
  },
  render: (args, log) => {
    const type2 = args.type === 'type-2'
    return (
      <div style={{ minHeight: 400 }}>
        <Header
          type={type2 ? 'type-2' : 'type-1'}
          navigation={
            <HeaderMenuToggle
              expanded={false}
              onClick={() => log('menu toggle')}
            />
          }
          breadcrumb={<Breadcrumb items={crumbs} leadingSeparator={type2} />}
        >
          <StatusIndicator status="warning" label="System warning" />
          {!type2 && <HeaderDivider />}
          <HeaderIconButton
            icon="documents/search"
            aria-label="Search"
            onClick={() => log('search')}
          />
          <HeaderIconButton
            icon="misc/bell"
            aria-label="Notifications"
            onClick={() => log('notifications')}
          />
          <HeaderIconButton
            icon="system/settings"
            aria-label="Settings"
            onClick={() => log('settings')}
          />
          {Boolean(args.language) && (
            <HeaderLanguage
              code="EN"
              flag={<Icon name="navigation/flag-english" size="large" />}
              aria-label="Language: English"
            />
          )}
          <HeaderDivider />
          {type2 && (
            <>
              <ContextSwitcher items={products} defaultValue="tx" align="end" />
              <HeaderDivider />
            </>
          )}
          <HeaderAvatar
            initials="RS"
            aria-label="Account"
            onClick={() => log('account')}
          />
        </Header>
      </div>
    )
  },
  code: (args) =>
    `<Header type="${args.type}" breadcrumb={<Breadcrumb items={items} />}>\n  <HeaderIconButton icon="misc/bell" aria-label="Notifications" />\n  <HeaderAvatar initials="RS" aria-label="Account" />\n</Header>`,
  examples: [
    { name: 'type 1', args: { type: 'type-1' } },
    { name: 'type 2', args: { type: 'type-2' } },
    { name: 'with language', args: { type: 'type-1', language: true } },
  ],
}
