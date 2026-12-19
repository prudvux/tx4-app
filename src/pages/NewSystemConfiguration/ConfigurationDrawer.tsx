import { Accordion } from '@/components/Accordion'
import { Button } from '@/components/Button'
import { DetailDrawer } from '@/components/DetailDrawer'
import { Icon } from '@/components/Icon'
import { InputText } from '@/components/InputText'
import type { MachinePartId } from '@/components/TestingMachine'

/** What the drawer is about: the machine's periphery, or one of its parts. */
export type DrawerContext = 'periphery' | { part: MachinePartId; name: string }

export type ConfigurationDrawerProps = {
  context: DrawerContext
  onClose: () => void
}

const devices = [
  'TestControl II (192.168.199.20)',
  'laserXtens (Direct Communication)',
  'Julabo CORIO CD (COM3)',
]

const extensometers: MachinePartId[] = [
  'clipOnExtensometer',
  'makroXtens',
  'videoXtens',
]

// Adding and opening devices, and the further parameters, have no screens yet.
const notBuiltYet = () => {}

/** The right side panel that opens for what the user is working on. */
export function ConfigurationDrawer({
  context,
  onClose,
}: ConfigurationDrawerProps) {
  if (context === 'periphery') {
    return (
      <DetailDrawer
        className="new-configuration__drawer"
        open
        onClose={onClose}
        title="Periphery Setup"
      >
        <div className="periphery__heading">
          <h3 className="text-heading-h3">Available Devices</h3>
          <Button
            severity="tertiary"
            size="medium"
            iconOnly
            icon={<Icon name="math/plus" />}
            aria-label="Add device"
            onClick={notBuiltYet}
          />
        </div>
        <ul className="periphery">
          {devices.map((device) => (
            <li key={device}>
              <span>{device}</span>
              <Button
                severity="tertiary"
                size="medium"
                iconOnly
                icon={<Icon name="arrows/angle-right" />}
                aria-label={`Open ${device}`}
                onClick={notBuiltYet}
              />
            </li>
          ))}
        </ul>
      </DetailDrawer>
    )
  }

  return (
    <DetailDrawer
      className="new-configuration__drawer"
      open
      onClose={onClose}
      title={context.name}
      actions={
        <Button severity="secondary" size="medium" onClick={notBuiltYet}>
          Additional Parameters
        </Button>
      }
    >
      {/* Their contents are folded away in the design. */}
      <Accordion variant="divided" header="Status">
        Linked
      </Accordion>
      <Accordion variant="divided" header="System Capabilities">
        Not designed yet.
      </Accordion>
      <Accordion
        // Each part starts afresh, with its configuration open.
        key={context.part}
        variant="divided"
        header="Configuration"
        defaultOpen
      >
        {extensometers.includes(context.part) ? (
          [1, 2, 3, 4].map((n) => (
            <InputText
              key={n}
              label={`Extensometer 0${n}`}
              value="Not linked"
              readOnly
            />
          ))
        ) : (
          <p>Nothing to configure for this part yet.</p>
        )}
      </Accordion>
    </DetailDrawer>
  )
}
