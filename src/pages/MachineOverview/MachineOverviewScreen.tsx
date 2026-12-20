import { Button } from '@/components/Button'
import { Chart } from '@/components/Chart'
import { Icon } from '@/components/Icon'
import { Message } from '@/components/Message'
import { TestingMachine } from '@/components/TestingMachine'
import { AppLayout } from '@/layouts/AppLayout/AppLayout'
import {
  details,
  devices,
  method,
  series,
  specimens,
  standard,
  strainLabels,
  stressAxis,
} from './machineOverviewData'
import './MachineOverviewScreen.css'

// Running a test and configuring the system have no screens yet.
const notBuiltYet = () => {}

export function MachineOverviewScreen() {
  return (
    <AppLayout
      contentLabel={series.title}
      current="continue"
      breadcrumb={[
        { label: 'Home', href: '#/' },
        { label: 'Continue' },
        { label: series.title },
      ]}
    >
      <div className="machine-overview">
        <header className="machine-overview__header">
          <Button
            severity="tertiary"
            size="medium"
            iconOnly
            icon={<Icon name="arrows/angle-left" />}
            aria-label="Back to start"
            onClick={() => (window.location.hash = '#/')}
          />
          <h1 className="machine-overview__title">{series.title}</h1>
          <div className="machine-overview__actions">
            <Button
              severity="secondary"
              size="medium"
              onClick={() =>
                (window.location.hash = '#/test-series/tensile/configure')
              }
            >
              Configure test
            </Button>
            <Button size="medium" onClick={notBuiltYet}>
              Run test
            </Button>
          </div>
        </header>

        <div className="machine-overview__body layout-grid">
          <section
            className="machine-overview__system"
            aria-labelledby="overview-system"
          >
            <h2 id="overview-system">Linked System Configuration</h2>
            <TestingMachine
              className="machine-overview__machine"
              extensometer="none"
              warnings={['loadCell']}
            />
            <dl className="machine-overview__devices">
              {devices.map(({ label, value, icon, tone }) => (
                <div key={label} className="machine-overview__tile">
                  <dt>{label}</dt>
                  <dd>
                    {value}
                    <span
                      className={`machine-overview__state machine-overview__state--${tone}`}
                    >
                      <Icon name={icon} />
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <Message
              severity="alert"
              icon={<Icon name="symbols/exclamation-circle" />}
            >
              <div className="machine-overview__toast">
                <span>
                  <strong>{series.configuration}</strong> is not active.
                  Configure the hardware before testing, or open the test in
                  view-only mode.
                </span>
                <Button
                  severity="tertiary"
                  rightIcon={<Icon name="system/external-link" size="small" />}
                  onClick={notBuiltYet}
                >
                  Configure System
                </Button>
              </div>
            </Message>
          </section>

          <section className="machine-overview__chart">
            <div className="machine-overview__plot">
              <Chart
                type="line"
                size="m"
                title="Stress vs strain"
                subtitle="4 specimens"
                headingLevel={2}
                labels={strainLabels}
                datasets={specimens}
                yAxis={stressAxis}
                formatValue={String}
                legendTitle="Legend"
                actionIcon="arrows/chevron-down"
                actionLabel="Chart options"
                onAction={notBuiltYet}
              />
              <p className="machine-overview__no-results">No Results Found</p>
            </div>
          </section>

          <aside className="machine-overview__method">
            <div>
              <h2>Test Method Overview</h2>
              <p className="machine-overview__subtitle">Test Specification</p>
            </div>
            <dl className="machine-overview__settings">
              {method.map(({ label, value, note }) => (
                <div key={label} className="machine-overview__tile">
                  <dt>{label}</dt>
                  <dd>
                    <strong>{value}</strong>
                    <span>{note}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <h2>Test Details</h2>
            <dl className="machine-overview__details">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <section
            className="machine-overview__standard"
            aria-labelledby="overview-standard"
          >
            <div>
              <h2 id="overview-standard">{standard.title}</h2>
              <p className="machine-overview__subtitle">
                Additional Information
              </p>
            </div>
            <p>{standard.text}</p>
            <h3>Key Points</h3>
            <dl className="machine-overview__points">
              {standard.points.map(([label, text]) => (
                <div key={label} className="machine-overview__tile">
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </AppLayout>
  )
}
