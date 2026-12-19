import { useState, useSyncExternalStore } from 'react'
import { Button } from '@/components/Button'
import { DataTable, type DataTableColumn } from '@/components/DataTable'
import { EmptyState } from '@/components/EmptyState'
import { Icon } from '@/components/Icon'
import { OptionsMenu, type OptionsMenuOption } from '@/components/OptionsMenu'
import { SegmentedControl } from '@/components/SegmentedControl'
import { Select } from '@/components/Select'
import { SystemConfigurationCard } from '@/components/SystemConfigurationCard'
import { Tabs } from '@/components/Tabs'
import { AppLayout } from '@/layouts/AppLayout'
import { ConfigurationFilter } from './ConfigurationFilter'
import { matches, noFilters } from './configurationFilters'
import { ConfigurationSearch } from './ConfigurationSearch'
import {
  currentUser,
  formatDateTime,
  systemConfigurations,
  type SystemConfiguration,
} from './systemConfigurationsData'
import './SystemConfigurationsScreen.css'

// The screens and dialogs these actions lead to are not built yet.
const notBuiltYet = () => {}

const actions: OptionsMenuOption[] = [
  { id: 'copy', label: 'Copy & Edit' },
  { id: 'overview', label: 'Machine Overview' },
  { id: 'rename', label: 'Rename' },
  { id: 'thumbnail', label: 'Edit Thumbnail' },
  { id: 'delete', label: 'Delete', danger: true, separated: true },
]

type Compare = (a: SystemConfiguration, b: SystemConfiguration) => number

const sorts: Record<string, { label: string; compare: Compare }> = {
  modified: {
    label: 'Last Modified',
    compare: (a, b) => b.modified.localeCompare(a.modified),
  },
  created: {
    label: 'Creation Date',
    compare: (a, b) => b.created.localeCompare(a.created),
  },
  name: { label: 'Name', compare: (a, b) => a.title.localeCompare(b.title) },
  fmax: {
    label: 'Fmax',
    compare: (a, b) => parseFloat(b.fmax) - parseFloat(a.fmax),
  },
}

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')

/** The same colour for the same person, from the letters of the name. */
const tone = (name: string) =>
  [...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % 4

const moreButton = (title: string) => (
  <OptionsMenu
    label={`More actions for ${title}`}
    options={actions}
    placement="bottom-end"
    onSelect={notBuiltYet}
  >
    {(trigger) => (
      <Button
        {...trigger}
        iconOnly
        severity="tertiary"
        className="configurations__more"
        aria-label={`More actions for ${title}`}
        icon={<Icon name="misc/ellipsis-vertical" />}
      />
    )}
  </OptionsMenu>
)

const columns: DataTableColumn<SystemConfiguration>[] = [
  { key: 'title', header: 'System configuration', minWidth: 260 },
  { key: 'fmax', header: 'Consolidated Fmax', width: 185 },
  { key: 'calibratedRange', header: 'Calibrated Range', width: 175 },
  {
    key: 'created',
    header: 'Creation Date',
    width: 185,
    render: (row) => formatDateTime(row.created),
  },
  {
    key: 'modified',
    header: 'Last Modified',
    width: 185,
    render: (row) => formatDateTime(row.modified),
  },
  {
    key: 'author',
    header: 'Modified by',
    minWidth: 190,
    render: (row) => (
      <span className="configurations__person">
        <span
          className={`configurations__avatar configurations__avatar--${tone(row.author)}`}
          aria-hidden="true"
        >
          {initials(row.author)}
        </span>
        {row.author}
      </span>
    ),
  },
  {
    key: 'actions',
    header: '',
    width: 56,
    render: (row) => moreButton(row.title),
  },
]

// Too narrow for every column: the creation date is the one to give up.
const narrow = '(width < 1440px)'

function useNarrowWindow() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia?.(narrow)
      query?.addEventListener('change', onChange)
      return () => query?.removeEventListener('change', onChange)
    },
    () => window.matchMedia?.(narrow).matches ?? false,
  )
}

export function SystemConfigurationsScreen() {
  const narrowWindow = useNarrowWindow()
  const [tab, setTab] = useState('all')
  const [sort, setSort] = useState('modified')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [filters, setFilters] = useState(noFilters)
  // The one configuration chosen from the search results.
  const [picked, setPicked] = useState<string>()

  const mine = systemConfigurations.filter((c) => c.author === currentUser)
  const inTab = tab === 'all' ? systemConfigurations : mine
  const shown = inTab
    .filter((c) => matches(c, filters) && (!picked || c.id === picked))
    .sort(sorts[sort]!.compare)

  return (
    <AppLayout
      breadcrumb={[
        { label: 'Home', href: '#/' },
        { label: 'System configuration' },
      ]}
      contentLabel="System configurations"
      current="system-configurations"
    >
      <div className="configurations layout-grid">
        <h1 className="configurations__heading">System configurations</h1>
        <div className="configurations__bar">
          <Tabs
            aria-label="Whose configurations"
            value={tab}
            onValueChange={(value) => {
              setTab(value)
              setPicked(undefined)
            }}
            tabs={[
              { value: 'all', label: `All (${systemConfigurations.length})` },
              {
                value: 'mine',
                label: `My System Configurations (${mine.length})`,
              },
            ]}
          />
          <div className="configurations__views">
            <Select
              className="configurations__sort"
              aria-label="Sort by"
              leftIcon={<Icon name="arrows/verticall" size="small" />}
              value={sort}
              options={Object.entries(sorts).map(([value, { label }]) => ({
                value,
                label,
              }))}
              onValueChange={setSort}
            />
            <SegmentedControl
              aria-label="View"
              value={view}
              onValueChange={setView}
              segments={[
                {
                  value: 'grid',
                  label: 'Grid',
                  icon: <Icon name="general/gridfour" size="small" />,
                },
                {
                  value: 'list',
                  label: 'List',
                  icon: <Icon name="general/listdashes" size="small" />,
                },
              ]}
            />
          </div>
        </div>

        <div className="configurations__controls">
          <div className="configurations__find">
            <ConfigurationSearch
              configurations={inTab}
              onQueryChange={() => setPicked(undefined)}
              onPick={(c) => setPicked(c.id)}
            />
            <ConfigurationFilter
              configurations={systemConfigurations}
              filters={filters}
              onApply={setFilters}
            />
          </div>
          <Button
            severity="secondary"
            size="medium"
            leftIcon={<Icon name="math/plus" />}
            onClick={() => {
              window.location.hash = '#/system-configurations/new'
            }}
          >
            New System Configuration
          </Button>
        </div>

        {shown.length === 0 ? (
          <EmptyState
            className="configurations__results"
            type="empty"
            title="No system configurations match"
            description="Try another search or change the filters."
          />
        ) : view === 'grid' ? (
          <ul className="configurations__results configurations__cards">
            {shown.map((configuration) => (
              <li key={configuration.id}>
                <SystemConfigurationCard
                  title={configuration.title}
                  author={configuration.author}
                  date={formatDateTime(configuration.modified)}
                  fmax={configuration.fmax}
                  calibratedRange={configuration.calibratedRange}
                  extensometer={configuration.extensometer}
                  highlight={configuration.highlight}
                  headingLevel={2}
                  onOpen={notBuiltYet}
                  menu={{ options: actions, onSelect: notBuiltYet }}
                />
              </li>
            ))}
          </ul>
        ) : (
          <DataTable
            className="configurations__results"
            aria-label="System configurations"
            columns={
              narrowWindow
                ? columns.filter((column) => column.key !== 'created')
                : columns
            }
            rows={shown}
            getRowKey={(row) => row.id}
            getRowLabel={(row) => row.title}
          />
        )}
      </div>
    </AppLayout>
  )
}
