import { useState, type ReactElement } from 'react'
import { Breadcrumb } from '@/components/Breadcrumb'
import { Button } from '@/components/Button'
import { Header } from '@/components/Header'
import { Icon } from '@/components/Icon'
import { InputText } from '@/components/InputText'
import { Tag } from '@/components/Tag'
import { Icons, Logos } from './Brand'
import { breadcrumbStory } from './breadcrumbStory'
import { buttonStory } from './buttonStory'
import {
  Colours,
  Elevation,
  Layout,
  Radius,
  Spacing,
  Typography,
} from './Foundations'
import { inputTextStory, textareaStory } from './inputStories'
import { multiSelectStory } from './multiSelectStory'
import { searchStory } from './searchStory'
import { selectStory } from './selectStory'
import { StoryView } from './StoryView'
import { datePickerStory } from './datePickerStory'
import { timePickerStory } from './timePickerStory'
import { timeRangeStory } from './timeRangeStory'
import { contextSwitcherStory } from './contextSwitcherStory'
import { headerStory } from './headerStory'
import { sideNavigationStory } from './sideNavigationStory'
import { appShellStory } from './appShellStory'
import { filterPanelStory } from './filterPanelStory'
import { liveValueStory } from './liveValueStory'
import { cardStory } from './cardStory'
import { testCardStory } from './testCardStory'
import { toolbarStory } from './toolbarStory'
import { optionsMenuStory } from './optionsMenuStory'
import { systemConfigurationCardStory } from './systemConfigurationCardStory'
import { detailDrawerStory } from './detailDrawerStory'
import { messageStory } from './messageStory'
import { metricCardStory } from './metricCardStory'
import { stepCardStory, stepScrollerStory } from './stepScrollerStory'
import { chartStory } from './chartStory'
import { countStory } from './countStory'
import { rotatorCardStory } from './rotatorCardStory'
import { rotatorStory } from './rotatorStory'
import { screensaverStory } from './screensaverStory'
import { emptyStateStory } from './emptyStateStory'
import { dataTableStory } from './dataTableStory'
import { timePresetStory } from './timePresetStory'
import { statusIndicatorStory } from './statusIndicatorStory'
import { dividerStory } from './dividerStory'
import { chipStory } from './chipStory'
import { tabsStory } from './tabsStory'
import { accordionStory } from './accordionStory'
import { tagStory } from './tagStory'
import { tooltipStory } from './tooltipStory'
import { paginationStory, tableFooterStory } from './paginationStories'
import { stepperStory } from './stepperStory'
import { checkboxStory } from './checkboxStory'
import { radioButtonStory } from './radioButtonStory'
import { toggleStory } from './toggleStory'
import { linkStory } from './linkStory'
import { machinePartStories } from './machinePartStories'
import { specimenIllustrationStories } from './specimenIllustrationStories'
import { testingMachineStory } from './testingMachineStory'
import { unitInputStory } from './unitInputStory'
import './StyleGuide.css'

const groups = {
  Foundations: {
    colours: { name: 'Colours', Page: Colours },
    typography: { name: 'Typography', Page: Typography },
    spacing: { name: 'Spacing', Page: Spacing },
    radius: { name: 'Radius and borders', Page: Radius },
    elevation: { name: 'Elevation', Page: Elevation },
    layout: { name: 'Layout grid', Page: Layout },
    icons: { name: 'Icons', Page: Icons },
    logos: { name: 'Logos', Page: Logos },
  },
  // Add a story here for each new component.
  Machine: {
    'testing-machine': {
      name: testingMachineStory.name,
      Page: () => (
        <StoryView key="testing-machine" story={testingMachineStory} />
      ),
    },
  },
  'Machine parts': Object.fromEntries(
    Object.entries(machinePartStories).map(([key, story]) => [
      key,
      { name: story.name, Page: () => <StoryView key={key} story={story} /> },
    ]),
  ) as Record<
    keyof typeof machinePartStories,
    { name: string; Page: () => ReactElement }
  >,
  'Specimen illustrations': Object.fromEntries(
    Object.entries(specimenIllustrationStories).map(([key, story]) => [
      key,
      { name: story.name, Page: () => <StoryView key={key} story={story} /> },
    ]),
  ) as Record<
    keyof typeof specimenIllustrationStories,
    { name: string; Page: () => ReactElement }
  >,
  Components: {
    accordion: {
      name: accordionStory.name,
      Page: () => <StoryView key="accordion" story={accordionStory} />,
    },
    breadcrumb: {
      name: breadcrumbStory.name,
      Page: () => <StoryView key="breadcrumb" story={breadcrumbStory} />,
    },
    button: {
      name: buttonStory.name,
      Page: () => <StoryView key="button" story={buttonStory} />,
    },
    'input-text': {
      name: inputTextStory.name,
      Page: () => <StoryView key="input-text" story={inputTextStory} />,
    },
    textarea: {
      name: textareaStory.name,
      Page: () => <StoryView key="textarea" story={textareaStory} />,
    },
    'unit-input': {
      name: unitInputStory.name,
      Page: () => <StoryView key="unit-input" story={unitInputStory} />,
    },
    select: {
      name: selectStory.name,
      Page: () => <StoryView key="select" story={selectStory} />,
    },
    'multi-select': {
      name: multiSelectStory.name,
      Page: () => <StoryView key="multi-select" story={multiSelectStory} />,
    },
    link: {
      name: linkStory.name,
      Page: () => <StoryView key="link" story={linkStory} />,
    },
    toggle: {
      name: toggleStory.name,
      Page: () => <StoryView key="toggle" story={toggleStory} />,
    },
    'radio-button': {
      name: radioButtonStory.name,
      Page: () => <StoryView key="radio-button" story={radioButtonStory} />,
    },
    checkbox: {
      name: checkboxStory.name,
      Page: () => <StoryView key="checkbox" story={checkboxStory} />,
    },
    stepper: {
      name: stepperStory.name,
      Page: () => <StoryView key="stepper" story={stepperStory} />,
    },
    pagination: {
      name: paginationStory.name,
      Page: () => <StoryView key="pagination" story={paginationStory} />,
    },
    'table-footer': {
      name: tableFooterStory.name,
      Page: () => <StoryView key="table-footer" story={tableFooterStory} />,
    },
    tabs: {
      name: tabsStory.name,
      Page: () => <StoryView key="tabs" story={tabsStory} />,
    },
    chip: {
      name: chipStory.name,
      Page: () => <StoryView key="chip" story={chipStory} />,
    },
    tag: {
      name: tagStory.name,
      Page: () => <StoryView key="tag" story={tagStory} />,
    },
    tooltip: {
      name: tooltipStory.name,
      Page: () => <StoryView key="tooltip" story={tooltipStory} />,
    },
    'date-picker': {
      name: datePickerStory.name,
      Page: () => <StoryView key="date-picker" story={datePickerStory} />,
    },
    'time-picker': {
      name: timePickerStory.name,
      Page: () => <StoryView key="time-picker" story={timePickerStory} />,
    },
    'time-range': {
      name: timeRangeStory.name,
      Page: () => <StoryView key="time-range" story={timeRangeStory} />,
    },
    'context-switcher': {
      name: contextSwitcherStory.name,
      Page: () => (
        <StoryView key="context-switcher" story={contextSwitcherStory} />
      ),
    },
    header: {
      name: headerStory.name,
      Page: () => <StoryView key="header" story={headerStory} />,
    },
    'side-navigation': {
      name: sideNavigationStory.name,
      Page: () => (
        <StoryView key="side-navigation" story={sideNavigationStory} />
      ),
    },
    'app-shell': {
      name: appShellStory.name,
      Page: () => <StoryView key="app-shell" story={appShellStory} />,
    },
    'filter-panel': {
      name: filterPanelStory.name,
      Page: () => <StoryView key="filter-panel" story={filterPanelStory} />,
    },
    'live-value': {
      name: liveValueStory.name,
      Page: () => <StoryView key="live-value" story={liveValueStory} />,
    },
    card: {
      name: cardStory.name,
      Page: () => <StoryView key="card" story={cardStory} />,
    },
    'test-card': {
      name: testCardStory.name,
      Page: () => <StoryView key="test-card" story={testCardStory} />,
    },
    'system-configuration-card': {
      name: systemConfigurationCardStory.name,
      Page: () => (
        <StoryView
          key="system-configuration-card"
          story={systemConfigurationCardStory}
        />
      ),
    },
    'options-menu': {
      name: optionsMenuStory.name,
      Page: () => <StoryView key="options-menu" story={optionsMenuStory} />,
    },
    toolbar: {
      name: toolbarStory.name,
      Page: () => <StoryView key="toolbar" story={toolbarStory} />,
    },
    'detail-drawer': {
      name: detailDrawerStory.name,
      Page: () => <StoryView key="detail-drawer" story={detailDrawerStory} />,
    },
    message: {
      name: messageStory.name,
      Page: () => <StoryView key="message" story={messageStory} />,
    },
    'rotator-card': {
      name: rotatorCardStory.name,
      Page: () => <StoryView key="rotator-card" story={rotatorCardStory} />,
    },
    rotator: {
      name: rotatorStory.name,
      Page: () => <StoryView key="rotator" story={rotatorStory} />,
    },
    'step-card': {
      name: stepCardStory.name,
      Page: () => <StoryView key="step-card" story={stepCardStory} />,
    },
    'step-scroller': {
      name: stepScrollerStory.name,
      Page: () => <StoryView key="step-scroller" story={stepScrollerStory} />,
    },
    'metric-card': {
      name: metricCardStory.name,
      Page: () => <StoryView key="metric-card" story={metricCardStory} />,
    },
    chart: {
      name: chartStory.name,
      Page: () => <StoryView key="chart" story={chartStory} />,
    },
    count: {
      name: countStory.name,
      Page: () => <StoryView key="count" story={countStory} />,
    },
    screensaver: {
      name: screensaverStory.name,
      Page: () => <StoryView key="screensaver" story={screensaverStory} />,
    },
    'empty-state': {
      name: emptyStateStory.name,
      Page: () => <StoryView key="empty-state" story={emptyStateStory} />,
    },
    'data-table': {
      name: dataTableStory.name,
      Page: () => <StoryView key="data-table" story={dataTableStory} />,
    },
    divider: {
      name: dividerStory.name,
      Page: () => <StoryView key="divider" story={dividerStory} />,
    },
    'status-indicator': {
      name: statusIndicatorStory.name,
      Page: () => (
        <StoryView key="status-indicator" story={statusIndicatorStory} />
      ),
    },
    'time-preset': {
      name: timePresetStory.name,
      Page: () => <StoryView key="time-preset" story={timePresetStory} />,
    },
    search: {
      name: searchStory.name,
      Page: () => <StoryView story={searchStory} />,
    },
  },
}

const pages = {
  ...groups.Foundations,
  ...groups.Machine,
  ...groups.Components,
  ...groups['Machine parts'],
  ...groups['Specimen illustrations'],
}

export default function StyleGuidePage({ section }: { section: string }) {
  const id = section in pages ? (section as keyof typeof pages) : 'colours'
  const { name, Page } = pages[id]
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()

  const group = Object.entries(groups).find(([, items]) => id in items)![0]
  const shown = Object.entries(groups)
    .map(([title, items]) => ({
      title,
      items: Object.entries(items).filter(([, item]) =>
        item.name.toLowerCase().includes(needle),
      ),
    }))
    .filter(({ items }) => items.length > 0)

  return (
    <div className="sg">
      <Header
        className="sg-header"
        breadcrumb={
          <Breadcrumb
            items={[
              { label: 'Design system', href: '#/design-system' },
              { label: name },
            ]}
          />
        }
      >
        <Button
          severity="tertiary"
          leftIcon={<Icon name="arrows/chevron-left" size="small" />}
          onClick={() => {
            window.location.hash = '#/'
          }}
        >
          Back to app
        </Button>
      </Header>
      <nav className="sg-nav" aria-label="Design system">
        <div className="sg-nav__search">
          <InputText
            aria-label="Find a page"
            placeholder="Find a page"
            leftIcon={<Icon name="system/search" size="small" />}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        {shown.length === 0 && <p className="sg-nav__empty">No pages found.</p>}
        {shown.map(({ title, items }) => (
          <div key={title}>
            <p className="sg-nav__group">
              {title}
              <span className="sg-nav__count">{items.length}</span>
            </p>
            <ul>
              {items.map(([key, item]) => (
                <li key={key}>
                  <a
                    href={`#/design-system/${key}`}
                    aria-current={key === id ? 'page' : undefined}
                  >
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <main className="sg-main">
        <div className="sg-content">
          <div className="sg-title">
            <Tag color="cyan">{group}</Tag>
            <h1 className="sg-title__text">{name}</h1>
          </div>
          <Page />
        </div>
      </main>
    </div>
  )
}
