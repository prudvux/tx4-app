import { useEffect, useState, type ComponentProps } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import {
  OptionsMenu,
  type OptionsMenuProps,
  type OptionsMenuTriggerProps,
} from '@/components/OptionsMenu'
import type {
  Extensometer,
  PartState,
} from '@/components/TestingMachine/testingMachineModel'
import {
  renderThumbnail,
  type ConfigurationHighlight,
  type Thumbnail,
} from './thumbnail'
import { TruncatedText } from './TruncatedText'
import './SystemConfigurationCard.css'

export type SystemConfigurationCardProps = Omit<
  ComponentProps<'article'>,
  'title' | 'children' | 'onClick'
> & {
  title: string
  date: string
  author: string
  /** Largest force, with its unit: "5 kN". */
  fmax: string
  /** With its unit: "1-10kN". */
  calibratedRange: string
  extensometer?: Extensometer | 'none'
  loadCell?: Exclude<PartState, 'unlinked'>
  specimen?: Exclude<PartState, 'unlinked'>
  /**
   * The part the thumbnail zooms in on. By default the extensometer, or the
   * test area when none is fitted.
   */
  highlight?: ConfigurationHighlight
  /** Makes the whole card a button that opens it. */
  onOpen?: () => void
  /** Shows the "More" button. */
  onMore?: () => void
  /** The actions behind the "More" button, which it then opens. */
  menu?: Pick<OptionsMenuProps, 'options' | 'onSelect'>
  /** Level of the heading element. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
}

const names: Record<ConfigurationHighlight, string> = {
  testArea: 'test area',
  loadFrame: 'load frame',
  crosshead: 'crosshead',
  upperGrip: 'upper grip',
  lowerGrip: 'lower grip',
  remoteControl: 'remote control',
  controlPanel: 'control panel',
  safetyDoor: 'safety door',
  baseStand: 'base and stand',
  specimen: 'specimen',
  loadCell: 'load cell',
  clipOnExtensometer: 'clip-on extensometer',
  makroXtens: 'makroXtens extensometer',
  videoXtens: 'videoXtens extensometer',
}

/** Figma's system configuration card, with a zoomed-in view of the machine. */
export function SystemConfigurationCard({
  title,
  date,
  author,
  fmax,
  calibratedRange,
  extensometer = 'none',
  loadCell = 'linked',
  specimen = 'linked',
  highlight = extensometer === 'none' ? 'testArea' : extensometer,
  onOpen,
  onMore,
  menu,
  headingLevel = 3,
  className,
  ...props
}: SystemConfigurationCardProps) {
  const Heading = `h${headingLevel}` as const
  const key = [specimen, loadCell, extensometer, highlight].join()
  const [drawn, setDrawn] = useState<{
    key: string
    thumbnail: Thumbnail | null
  }>()

  useEffect(() => {
    // One card per task, so that a long list does not freeze the page.
    const timer = setTimeout(() =>
      setDrawn({
        key,
        thumbnail: renderThumbnail({
          specimen,
          loadCell,
          extensometer,
          highlight,
        }),
      }),
    )
    return () => clearTimeout(timer)
  }, [key, specimen, loadCell, extensometer, highlight])

  // The keyboard reaches the card, not its texts.
  const [focused, setFocused] = useState(false)

  const thumbnail = drawn?.key === key ? drawn.thumbnail : undefined
  const moreLabel = `More actions for ${title}`
  const more = (trigger?: OptionsMenuTriggerProps) => (
    <Button
      onClick={onMore}
      {...trigger}
      iconOnly
      severity="tertiary"
      className="system-card__more"
      aria-label={moreLabel}
      icon={<Icon name="misc/ellipsis-vertical" />}
    />
  )

  return (
    <article
      {...props}
      className={['system-card', className].filter(Boolean).join(' ')}
    >
      {onOpen && (
        <button
          type="button"
          className="system-card__open"
          aria-label={`Open ${title}`}
          onClick={onOpen}
          onFocus={(event) =>
            setFocused(event.target.matches(':focus-visible'))
          }
          onBlur={() => setFocused(false)}
        />
      )}
      <div className="system-card__top">
        <div className="system-card__header">
          <p className="system-card__meta">
            <span>{date}</span>
            <span aria-hidden="true">•</span>
            <TruncatedText
              className="system-card__author"
              // Below: above it, the top row's would be cut off by the list.
              direction="up"
              text={author}
              onClick={onOpen}
            />
          </p>
          {menu ? (
            <OptionsMenu {...menu} label={moreLabel} placement="bottom-end">
              {more}
            </OptionsMenu>
          ) : (
            onMore && more()
          )}
        </div>
        <div
          className="system-card__thumbnail"
          role="img"
          aria-label={`Testing machine, zoomed in on the ${names[highlight]}`}
          aria-busy={thumbnail === undefined}
        >
          {thumbnail && (
            <>
              <img
                className="system-card__backdrop"
                src={thumbnail.backdrop}
                alt=""
              />
              <img src={thumbnail.highlight} alt="" />
            </>
          )}
          {thumbnail === null && <span>No 3D preview</span>}
        </div>
      </div>
      <Heading className="system-card__title">
        <TruncatedText
          className="system-card__name"
          text={title}
          focused={focused}
          onClick={onOpen}
        />
      </Heading>
      <dl className="system-card__specs">
        <div>
          <dt className="system-card__fmax">fmax</dt>
          <dd>{fmax}</dd>
        </div>
        <span aria-hidden="true">•</span>
        <div>
          <dt>Calibrated Range</dt>
          <dd>{calibratedRange}</dd>
        </div>
      </dl>
    </article>
  )
}
