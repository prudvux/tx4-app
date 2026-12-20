import { useEffect, useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { Link } from '@/components/Link'
import { LiveValue, LiveValueRow } from '@/components/LiveValue'
import { StepScroller } from '@/components/StepScroller'
import { Toggle } from '@/components/Toggle'
import { Toolbar } from '@/components/Toolbar'
import { Tooltip } from '@/components/Tooltip'
import { AppLayout } from '@/layouts/AppLayout/AppLayout'
import { AdvancedDrawer } from './AdvancedDrawer'
import { ParameterField } from './ParameterField'
import { ParameterSearch } from './ParameterSearch'
import { resultGroups, steps, type Parameter, type StepId } from './parameters'
import { searchEntries, type SearchEntry } from './searchIndex'
import { StepRail } from './StepRail'
import { StepVisual } from './StepVisual'
import { hasSeparationConflict, initialValues } from './values'
import './ConfigureTestScreen.css'

const title = 'ISO 527-2 Plastics Tensile - Z010'

const stepIndex = (id: StepId) => steps.findIndex((step) => step.id === id)

// Running the test and the program's menu have no screens yet.
const notBuiltYet = () => {}

export function ConfigureTestScreen() {
  const [values, setValues] = useState(initialValues)
  const [active, setActive] = useState(0)
  const [drawer, setDrawer] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [specimenFocused, setSpecimenFocused] = useState(false)
  // A parameter to move to once its step or drawer is on screen.
  const [target, setTarget] = useState<{ id: string } | null>(null)

  const step = steps[active]
  const conflict = hasSeparationConflict(values)

  useEffect(() => {
    if (!target) return
    const holder = document.querySelector(
      `.configure [data-parameter="${target.id}"]`,
    )
    holder
      ?.querySelector<HTMLElement>('input, button')
      ?.focus({ preventScroll: true })
    holder?.scrollIntoView?.({ block: 'nearest' })
  }, [target])

  function goTo(index: number) {
    setActive(index)
    setSpecimenFocused(false)
  }

  function reveal(id: string, stepId: StepId) {
    goTo(stepIndex(stepId))
    setTarget({ id })
  }

  function handleSearch(entry: SearchEntry) {
    reveal(entry.id, entry.step)
    setDrawer(entry.advanced)
    if (entry.group) setOpenGroup(entry.group)
  }

  function field(parameter: Parameter) {
    const separation = parameter.id === 'gripSeparation'
    const dependent = conflict && (separation || parameter.id === 'gageLength')
    return (
      <ParameterField
        key={parameter.id}
        parameter={parameter}
        values={values}
        onChange={setValues}
        onFocus={() => setSpecimenFocused(parameter.id === 'specimenId')}
        error={
          separation && conflict
            ? 'Conflicts with dependent parameter.'
            : undefined
        }
        note={
          dependent && (
            <p className="configure-field__note">
              {!separation && <span>Dependent value</span>}
              <Link
                href="#/test-series/tensile/configure"
                onClick={(event) => {
                  event.preventDefault()
                  if (separation) reveal('gageLength', 'strain')
                  else reveal('gripSeparation', 'preload')
                }}
              >
                {separation
                  ? 'Gage length'
                  : 'Grip-to-grip separation at start position'}
              </Link>
            </p>
          )
        }
      />
    )
  }

  const cards = steps.map((each) => ({
    id: each.id,
    title: each.title,
    actions: each.id !== 'specimen' && (
      <Tooltip text="Additional parameters">
        <Button
          severity="tertiary"
          iconOnly
          icon={<Icon name="documents/filter" size="large" />}
          aria-label="Additional parameters"
          aria-expanded={drawer}
          onClick={() => setDrawer(!drawer)}
        />
      </Tooltip>
    ),
    content:
      each.id === 'results'
        ? resultGroups.map((group) => (
            <div
              key={group.id}
              className="configure-switch"
              data-parameter={group.id}
            >
              <span aria-hidden="true">{group.label}</span>
              <Toggle
                aria-label={group.label}
                checked={Boolean(values.groups[group.id])}
                onChange={(event) =>
                  setValues({
                    ...values,
                    groups: {
                      ...values.groups,
                      [group.id]: event.target.checked,
                    },
                  })
                }
              />
            </div>
          ))
        : each.parameters.map(field),
  }))

  return (
    <AppLayout
      contentLabel="Configure test"
      breadcrumb={[
        { label: 'Home', href: '#/' },
        { label: 'Continue' },
        { label: title, href: '#/test-series/tensile' },
        { label: 'Configure Test' },
      ]}
    >
      <div
        className={`configure layout-grid${drawer ? ' configure--drawer' : ''}`}
      >
        <LiveValueRow className="configure__values">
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

        <section className="configure__panel" aria-label="Test program">
          <header className="configure__header">
            <h1 className="configure__title">{title} (10 kN)</h1>
            <ParameterSearch
              entries={searchEntries(values)}
              onSelect={handleSearch}
            />
            <Button
              className="configure__system"
              severity="secondary"
              leftIcon={<Icon name="symbols/exclamation-triangle" />}
              onClick={() => (window.location.hash = '#/system-configurations')}
            >
              Configure System
            </Button>
            <Button
              severity="tertiary"
              size="medium"
              iconOnly
              icon={<Icon name="misc/ellipsis-vertical" />}
              aria-label="More actions"
              onClick={notBuiltYet}
            />
          </header>

          <div className="configure__content">
            <StepRail
              steps={steps}
              current={active}
              invalid={conflict ? [stepIndex('preload')] : []}
              onSelect={goTo}
            />
            <StepScroller
              className="configure__steps"
              aria-label="Test configuration"
              headingLevel={2}
              steps={cards}
              activeStep={active}
              onStepChange={goTo}
              finishLabel="Run Test"
              // A test with conflicting values goes back to them instead.
              onFinish={() =>
                conflict ? reveal('gripSeparation', 'preload') : notBuiltYet()
              }
            />
            <StepVisual
              step={step.id}
              values={values}
              specimenFocused={specimenFocused}
            />
          </div>
        </section>

        {drawer && (
          <AdvancedDrawer
            step={step}
            values={values}
            onChange={setValues}
            openGroup={openGroup}
            onOpenGroupChange={setOpenGroup}
            onClose={() => setDrawer(false)}
          />
        )}

        <Toolbar className="configure__toolbar" />
      </div>
    </AppLayout>
  )
}
