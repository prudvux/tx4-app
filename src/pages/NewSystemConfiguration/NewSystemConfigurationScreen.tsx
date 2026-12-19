import { useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { LiveValue, LiveValueRow } from '@/components/LiveValue'
import { StepCard } from '@/components/StepCard'
import { Tag } from '@/components/Tag'
import {
  TestingMachine,
  machinePartNames,
  type MachinePartId,
  type MachineZoom,
} from '@/components/TestingMachine'
import { Toolbar } from '@/components/Toolbar'
import { Tooltip } from '@/components/Tooltip'
import { UnitInput } from '@/components/UnitInput'
import { AppLayout } from '@/layouts/AppLayout/AppLayout'
import { systemConfigurations } from '@/pages/SystemConfigurations/systemConfigurationsData'
import { ConfigurationDrawer, type DrawerContext } from './ConfigurationDrawer'
import { newConfigurationTitle } from './configurationTitle'
import { InlineTitle } from './InlineTitle'
import settingsIcon from './settings.svg'
import './NewSystemConfigurationScreen.css'

// `parts` are what the parameter is about: the machine zooms to them.
const parameters: { id: string; label: string; parts: MachinePartId[] }[] = [
  // The distance between the two grips.
  {
    id: 'toolSpacing',
    label: 'Tool Spacing',
    parts: ['upperGrip', 'lowerGrip'],
  },
  // Measured on the specimen by the extensometer's arms.
  {
    id: 'gaugeLength',
    label: 'Initial gauge length L₀',
    parts: ['clipOnExtensometer', 'specimen'],
  },
  // How far down the crosshead may travel.
  { id: 'lowerSoftEnd', label: 'Lower soft end', parts: ['crosshead'] },
]

// Linking, settings and the menu have no screens yet.
const notBuiltYet = () => {}

export function NewSystemConfigurationScreen() {
  const [title, setTitle] = useState(() =>
    newConfigurationTitle(
      new Date(),
      systemConfigurations.map((configuration) => configuration.title),
    ),
  )
  const [values, setValues] = useState<Record<string, string>>({})
  const [saved, setSaved] = useState<Record<string, string>>({})
  const [focusedParts, setFocusedParts] = useState<MachinePartId[]>()
  const releaseFocus = () => setFocusedParts(undefined)

  // The drawer follows what the user is on: a picked part, or the settings.
  const [selected, setSelected] = useState<MachinePartId | null>(null)
  const [periphery, setPeriphery] = useState(false)
  const [zoom, setZoom] = useState<MachineZoom>('full')
  const drawer: DrawerContext | null = periphery
    ? 'periphery'
    : selected && { part: selected, name: machinePartNames[selected] }
  const closeDrawer = () => {
    setPeriphery(false)
    setSelected(null)
    setZoom('full')
  }
  const changed = parameters.some(
    ({ id }) => (values[id] ?? '') !== (saved[id] ?? ''),
  )

  return (
    <AppLayout
      current="system-configurations"
      contentLabel="New system configuration"
      breadcrumb={[
        { label: 'Home', href: '#/' },
        {
          label: 'New System Configuration',
          href: '#/system-configurations',
        },
        { label: title },
      ]}
    >
      <div
        className={`new-configuration layout-grid${drawer ? ' new-configuration--drawer' : ''}`}
      >
        <LiveValueRow className="new-configuration__values">
          <LiveValue label="Force" value="0" unit="N" unitLabel="newtons" />
          <LiveValue
            label="Crosshead"
            value="114"
            unit="mm"
            unitLabel="millimetres"
          />
          <LiveValue
            label="Crosshead absolute"
            value="400"
            unit="mm"
            unitLabel="millimetres"
          />
        </LiveValueRow>

        <section
          className="new-configuration__panel"
          aria-label="Configuration"
        >
          <header className="new-configuration__header">
            <InlineTitle value={title} onChange={setTitle} />
            <div className="new-configuration__actions">
              <Tag
                size="large"
                icon={<Icon name="symbols/exclamation-circle" />}
              >
                No Test Program is Linked
              </Tag>
              <Tooltip text="Link Test Program" direction="up">
                <Button
                  severity="tertiary"
                  size="large"
                  iconOnly
                  icon={<Icon name="general/link-2" />}
                  aria-label="Link Test Program"
                  onClick={notBuiltYet}
                />
              </Tooltip>
              <Tooltip text="Periphery Setup" direction="up">
                <Button
                  severity="tertiary"
                  size="large"
                  iconOnly
                  // The design's own gear: the icon set's is drawn smaller and heavier.
                  icon={<img src={settingsIcon} alt="" />}
                  aria-label="Periphery Setup"
                  aria-expanded={periphery}
                  onClick={() => {
                    releaseFocus()
                    setSelected(null)
                    setZoom('full')
                    setPeriphery(!periphery)
                  }}
                />
              </Tooltip>
              <Button
                severity="tertiary"
                size="large"
                iconOnly
                icon={<Icon name="misc/ellipsis-vertical" />}
                aria-label="More actions"
                onClick={notBuiltYet}
              />
            </div>
          </header>

          <div className="new-configuration__content">
            <div className="new-configuration__params">
              <StepCard
                className="new-configuration__parameters"
                title="Essential Parameters"
                headingLevel={2}
                actions={
                  <Button
                    severity="tertiary"
                    iconOnly
                    icon={<Icon name="documents/filter" />}
                    aria-label="Choose parameters"
                    onClick={notBuiltYet}
                  />
                }
                nextLabel="Save"
                nextDisabled={!changed}
                onNext={() => setSaved(values)}
              >
                {parameters.map(({ id, label, parts }) => (
                  <div
                    key={id}
                    className="new-configuration__parameter"
                    onFocus={() => {
                      closeDrawer()
                      setFocusedParts(parts)
                    }}
                  >
                    <span aria-hidden="true">{label}</span>
                    <UnitInput
                      aria-label={label}
                      units={['mm', 'cm', 'in']}
                      placeholder="--"
                      value={values[id] ?? ''}
                      onChange={(event) =>
                        setValues({ ...values, [id]: event.target.value })
                      }
                    />
                  </div>
                ))}
              </StepCard>
            </div>
            <TestingMachine
              className="new-configuration__machine"
              focusedParts={focusedParts}
              selected={selected}
              zoom={zoom}
              footroom={80} // The zoom buttons.
              onZoomChange={(next) => {
                releaseFocus()
                setZoom(next)
                if (next === 'full') setSelected(null)
              }}
              onSelectedChange={(part) => {
                releaseFocus()
                setPeriphery(false)
                setSelected(part)
              }}
            />
          </div>
        </section>

        {drawer && (
          <ConfigurationDrawer context={drawer} onClose={closeDrawer} />
        )}

        <Toolbar className="new-configuration__toolbar" defaultCollapsed />
      </div>
    </AppLayout>
  )
}
