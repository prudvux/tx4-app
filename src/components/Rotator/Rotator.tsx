import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { RotatorCard } from '@/components/RotatorCard'
import arc from './arc.svg'
import './Rotator.css'

export type RotatorItem = {
  id: string
  title: string
  subtitle?: ReactNode
  image: string
  imageAlt?: string
  /** A `Tag` with the item's state, or a small `Button` to act on it. */
  status?: ReactNode
}

export type RotatorProps = Omit<ComponentProps<'div'>, 'aria-label'> & {
  items: RotatorItem[]
  /** The item at the marker, from 0. Leave it out to let the component keep track. */
  activeIndex?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  /** Figma's "Element Crop": more of the dial off the left edge. */
  crop?: boolean
  'aria-label': string
}

/*
 * Figma's places, by distance from the current item: the dot's angle, then the
 * card's left edge and middle measured from the centre of the dial.
 */
const places = [
  { angle: 0, left: 453, middle: 0 },
  { angle: 38, left: 340, middle: 325 },
  { angle: 78, left: 87, middle: 535 },
  // Out of sight, on the way round.
  { angle: 118, left: -200, middle: 660 },
]

/** The height of the whole design, in its own pixels. */
const height = 1200
/** A vertical swipe this long, in px, moves one item. */
const swipe = 50

/**
 * Figma's Rotator: items on a dial, one at the marker and the others faded
 * above and below. The dial is drawn at Figma's size and scaled to fit.
 */
export function Rotator({
  items,
  activeIndex,
  defaultIndex = 0,
  onIndexChange,
  crop = false,
  className,
  onKeyDown,
  onPointerDown,
  onPointerUp,
  ...props
}: RotatorProps) {
  const [ownIndex, setOwnIndex] = useState(defaultIndex)
  const [scale, setScale] = useState(1)
  const last = items.length - 1
  const active = Math.max(0, Math.min(activeIndex ?? ownIndex, last))
  const root = useRef<HTMLDivElement | null>(null)
  const dots = useRef<(HTMLButtonElement | null)[]>([])
  const press = useRef<number | null>(null)
  // From the left edge to the centre of the dial, and to the widest card's end.
  const centre = crop ? -255 : 0
  const width = centre + 850

  useEffect(() => {
    const node = root.current
    if (!node || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      const fit = Math.min(
        node.clientWidth / width,
        node.clientHeight / height,
        1,
      )
      if (fit > 0) setScale(fit)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [width])

  function go(index: number) {
    const next = Math.max(0, Math.min(index, last))
    if (next === active) return
    setOwnIndex(next)
    onIndexChange?.(next)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    // Only the dots: arrows inside a card belong to what is in it.
    if (!dots.current.includes(event.target as HTMLButtonElement)) return
    const moves: Record<string, number> = {
      ArrowUp: active - 1,
      ArrowDown: active + 1,
      Home: 0,
      End: last,
    }
    if (!(event.key in moves)) return
    event.preventDefault()
    const next = Math.max(0, Math.min(moves[event.key], last))
    go(next)
    dots.current[next]?.focus()
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    onPointerDown?.(event)
    press.current = event.clientY
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    onPointerUp?.(event)
    if (press.current === null) return
    const moved = event.clientY - press.current
    press.current = null
    if (Math.abs(moved) >= swipe) go(moved < 0 ? active + 1 : active - 1)
  }

  return (
    <div
      role="group"
      aria-roledescription="rotator"
      {...props}
      ref={(node) => {
        root.current = node
      }}
      className={['rotator', className].filter(Boolean).join(' ')}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div
        className="rotator__stage"
        style={{ left: centre * scale, transform: `scale(${scale})` }}
      >
        <div
          className="rotator__ring rotator__ring--outer"
          aria-hidden="true"
        />
        <div
          className="rotator__ring rotator__ring--inner"
          aria-hidden="true"
        />
        <div className="rotator__disc" aria-hidden="true" />
        <img className="rotator__arc" src={arc} alt="" draggable={false} />
        <div className="rotator__marker" aria-hidden="true" />

        {items.map((item, index) => {
          const offset = index - active
          const distance = Math.min(Math.abs(offset), places.length - 1)
          const side = Math.sign(offset)
          const place = places[distance]
          const current = offset === 0
          const hidden = distance === places.length - 1
          const state = [current && 'current', hidden && 'hidden']
          const classes = (name: string) =>
            [name, ...state.map((s) => s && `${name}--${s}`)]
              .filter(Boolean)
              .join(' ')
          return (
            <div key={item.id}>
              <button
                ref={(node) => {
                  dots.current[index] = node
                }}
                type="button"
                className={classes('rotator__dot')}
                style={{
                  transform: `rotate(${side * place.angle}deg) translateX(420px)`,
                }}
                aria-label={item.title}
                aria-current={current || undefined}
                tabIndex={current ? 0 : -1}
                onClick={() => go(index)}
              />
              <div
                className={classes('rotator__item')}
                style={{
                  transform: `translate(${place.left}px, ${side * place.middle}px) translateY(-50%)`,
                }}
              >
                <div inert={!current} aria-hidden={!current || undefined}>
                  <RotatorCard
                    variant={current ? 'default' : 'smaller'}
                    title={item.title}
                    subtitle={item.subtitle}
                    image={item.image}
                    imageAlt={item.imageAlt}
                    tag={item.status}
                  />
                </div>
                {!current && (
                  // A pointer shortcut; the dots do the same from the keyboard.
                  <div
                    className="rotator__peek"
                    aria-hidden="true"
                    onClick={() => go(index)}
                  />
                )}
              </div>
            </div>
          )
        })}
      </div>

      <p className="rotator__status" role="status">
        {items[active] &&
          `${items[active].title}, ${active + 1} of ${items.length}`}
      </p>
    </div>
  )
}
