import { useMemo, useState, type ReactNode } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { PartViewer, type PartViewerProps } from '@/components/PartViewer'
import {
  allParts,
  fixedParts,
  testingMachine,
  type LinkablePart,
  type MachinePartId,
  type MachineStates,
} from './testingMachineModel'
import './TestingMachine.css'

/** The whole machine, or zoomed in on the selection or the test area. */
export type MachineZoom = 'full' | 'focus'

export type TestingMachineProps = Omit<
  PartViewerProps,
  'part' | 'markers' | 'caption' | 'focus' | 'onPick' | 'footer'
> &
  Partial<MachineStates> & {
    /** Controls the zoom. Leave out to let the component keep track. */
    zoom?: MachineZoom
    defaultZoom?: MachineZoom
    onZoomChange?: (zoom: MachineZoom) => void
    /** Controls the selected part. Leave out to let the component keep track. */
    selected?: MachinePartId | null
    defaultSelected?: MachinePartId | null
    onSelectedChange?: (part: MachinePartId | null) => void
    /**
     * Zooms to these parts together, over any selection, such as the parts a
     * form field is about. Clear it in `onZoomChange` and `onSelectedChange`,
     * which report the user moving on.
     */
    focusedParts?: MachinePartId[]
    /** Parts that need attention: each gets a warning sign beside it. */
    warnings?: LinkablePart[]
    /** The unlink button next to a part was pressed. */
    onUnlinkedClick?: (part: LinkablePart) => void
  }

const zooms = [
  { id: 'full', label: 'Full Machine', icon: 'system/search-minus' },
  { id: 'focus', label: 'Focus Machine', icon: 'system/search-plus' },
] as const

export function TestingMachine({
  specimen = 'linked',
  loadCell = 'linked',
  extensometer = 'clipOnExtensometer',
  extensometerState = 'linked',
  zoom,
  defaultZoom,
  onZoomChange,
  selected,
  defaultSelected = null,
  onSelectedChange,
  focusedParts,
  warnings = [],
  onUnlinkedClick,
  view = 'front',
  controls = false,
  className,
  ...props
}: TestingMachineProps) {
  const [ownSelected, setOwnSelected] = useState(defaultSelected)
  const [ownZoom, setOwnZoom] = useState<MachineZoom>(
    defaultZoom ?? (defaultSelected ? 'focus' : 'full'),
  )
  // By value, so that a new array does not rebuild the model.
  const warningKey = warnings.join(' ')
  const part = useMemo(
    () =>
      testingMachine(
        { specimen, loadCell, extensometer, extensometerState },
        warningKey ? (warningKey.split(' ') as LinkablePart[]) : [],
      ),
    [specimen, loadCell, extensometer, extensometerState, warningKey],
  )

  const fitted: MachinePartId[] = [
    ...(Object.keys(fixedParts) as MachinePartId[]),
  ]
  if (specimen !== 'absent') fitted.push('specimen')
  if (loadCell !== 'absent') fitted.push('loadCell')
  if (extensometer !== 'none') fitted.push(extensometer)

  const unlinked: LinkablePart[] = []
  if (specimen === 'unlinked') unlinked.push('specimen')
  if (loadCell === 'unlinked') unlinked.push('loadCell')
  if (extensometer !== 'none' && extensometerState === 'unlinked')
    unlinked.push(extensometer)

  // A part that has been taken off the machine can no longer be selected.
  const wanted = selected === undefined ? ownSelected : selected
  const named = focusedParts?.filter((id) => fitted.includes(id)) ?? []
  const current =
    !named.length && wanted && fitted.includes(wanted) ? wanted : null
  const currentZoom = named.length ? 'focus' : (zoom ?? ownZoom)
  const shownSelected = current ? [current] : named

  const changeZoom = (next: MachineZoom) => {
    setOwnZoom(next)
    if (next !== currentZoom) onZoomChange?.(next)
  }
  const select = (next: MachinePartId | null) => {
    setOwnSelected(next)
    if (next !== current) onSelectedChange?.(next)
    changeZoom(next ? 'focus' : 'full')
  }

  // An extensometer is shown with the specimen it is measuring.
  const withSpecimen: string[] =
    current && current === extensometer
      ? [current, 'specimen']
      : current
        ? [current]
        : []
  const testArea = [
    'upperGrip',
    'lowerGrip',
    'specimen',
    'loadCell',
    'crosshead',
    ...(extensometer === 'none' ? [] : [extensometer]),
  ]
  const focus =
    currentZoom === 'full'
      ? { frame: null, solid: null }
      : named.length
        ? { frame: named, solid: named }
        : current
          ? { frame: [current], solid: withSpecimen }
          : { frame: testArea, solid: null }

  const markers: { id: string; content: ReactNode }[] = unlinked.map((id) => {
    const label = `${allParts[id].name} is not linked`
    return {
      id,
      content: (
        <Button
          className="testing-machine__unlinked"
          severity="destructive"
          iconOnly
          icon={<Icon name="general/link-break" size="small" />}
          aria-label={label}
          title={label}
          onClick={() => {
            select(id)
            onUnlinkedClick?.(id)
          }}
        />
      ),
    }
  })

  for (const id of warnings) {
    if (!fitted.includes(id) || unlinked.includes(id)) continue
    markers.push({
      id: `${id}:warning`,
      content: (
        <span className="testing-machine__warning">
          <Icon
            name="symbols/exclamation-triangle"
            label={`${allParts[id].name} requires attention`}
          />
        </span>
      ),
    })
  }

  return (
    <PartViewer
      aria-label={part.name}
      {...props}
      className={['testing-machine', className].filter(Boolean).join(' ')}
      view={view}
      controls={controls}
      part={part}
      markers={markers}
      caption={false}
      focus={focus}
      onPick={(id) => select(id as MachinePartId | null)}
      footer={
        <>
          <ul className="testing-machine__parts" aria-label="Machine parts">
            {fitted.map((id) => (
              <li key={id}>
                <button
                  type="button"
                  aria-pressed={shownSelected.includes(id)}
                  onClick={() => select(current === id ? null : id)}
                >
                  {allParts[id].name}
                </button>
              </li>
            ))}
          </ul>
          <p className="testing-machine__status" role="status">
            {shownSelected.length
              ? `${shownSelected.map((id) => allParts[id].name).join(' and ')} selected`
              : ''}
          </p>
          <div
            className="testing-machine__zoom"
            role="group"
            aria-label="Machine zoom"
          >
            {zooms.map(({ id, label, icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={currentZoom === id}
                onClick={() => {
                  if (id === 'full') select(null)
                  else changeZoom('focus')
                }}
              >
                <Icon name={icon} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </>
      }
    />
  )
}
