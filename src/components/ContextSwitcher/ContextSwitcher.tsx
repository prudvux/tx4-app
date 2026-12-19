import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { Icon } from '@/components/Icon'
import './ContextSwitcher.css'

export type ContextSwitcherItem = {
  id: string
  name: string
  description?: string
  /** A part of the name drawn in the brand red, such as the X in testXpert. */
  accent?: string
  /** 48px round. A circle with an X when left out. */
  logo?: ReactNode
  disabled?: boolean
}

export type ContextSwitcherProps = Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue' | 'onChange'
> & {
  items: readonly ContextSwitcherItem[]
  /** The id of the current product. */
  value?: string
  defaultValue?: string
  /** Called when another product is picked. */
  onChange?: (id: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Which edge of the button the panel lines up with. */
  align?: 'start' | 'end'
  /** Names the button and the list. */
  label?: string
}

function accented(name: string, accent?: string): ReactNode {
  const at = accent ? name.indexOf(accent) : -1
  if (!accent || at < 0) return name
  return (
    <>
      {name.slice(0, at)}
      <span className="context-switcher__accent">{accent}</span>
      {name.slice(at + accent.length)}
    </>
  )
}

export function ContextSwitcher({
  items,
  value,
  defaultValue,
  onChange,
  open,
  defaultOpen = false,
  onOpenChange,
  align = 'start',
  label = 'Switch product',
  className,
  ref,
  onBlur,
  ...rest
}: ContextSwitcherProps) {
  const id = useId()
  const [ownValue, setOwnValue] = useState(defaultValue)
  const [ownOpen, setOwnOpen] = useState(defaultOpen)
  const current = value ?? ownValue
  const shown = open ?? ownOpen

  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current!, [])
  // Set by this component's own button, so that a panel which starts open
  // does not take the focus of the page.
  const wantsFocus = useRef(false)

  function show(next: boolean) {
    setOwnOpen(next)
    if (next !== shown) onOpenChange?.(next)
  }

  const rows = () => [
    ...(menu.current?.querySelectorAll<HTMLButtonElement>(
      'button:not(:disabled)',
    ) ?? []),
  ]

  useEffect(() => {
    if (!shown || !wantsFocus.current) return
    wantsFocus.current = false
    const all = rows()
    const checked = all.find((row) => row.ariaChecked === 'true')
    ;(checked ?? all[0])?.focus()
  }, [shown])

  // The newest show, so that the listener below is added only once per opening.
  const latest = useRef(show)
  useEffect(() => {
    latest.current = show
  })

  useEffect(() => {
    if (!shown) return
    const outside = (event: Event) => {
      if (!root.current!.contains(event.target as Node)) latest.current(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [shown])

  function close() {
    show(false)
    trigger.current?.focus()
  }

  function pick(item: ContextSwitcherItem) {
    setOwnValue(item.id)
    if (item.id !== current) onChange?.(item.id)
    close()
  }

  function onMenuKeyDown(event: KeyboardEvent) {
    const all = rows()
    const at = all.indexOf(event.target as HTMLButtonElement)
    const to = {
      ArrowUp: at - 1,
      ArrowDown: at + 1,
      Home: 0,
      End: all.length - 1,
    }[event.key]
    if (to === undefined) return
    event.preventDefault()
    all[(to + all.length) % all.length]?.focus()
  }

  return (
    <div
      {...rest}
      ref={root}
      className={['context-switcher', className].filter(Boolean).join(' ')}
      onKeyDown={(event) => {
        rest.onKeyDown?.(event)
        if (!shown || event.key !== 'Escape') return
        event.preventDefault()
        close()
      }}
      onBlur={(event) => {
        onBlur?.(event)
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next)) show(false)
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="context-switcher__trigger"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={shown}
        aria-controls={shown ? id : undefined}
        onClick={() => {
          wantsFocus.current = !shown
          show(!shown)
        }}
      >
        <Icon name="navigation/context-switcher" />
      </button>
      {shown && (
        <div
          ref={menu}
          id={id}
          className={`context-switcher__panel context-switcher__panel--${align}`}
          role="menu"
          aria-label={label}
          onKeyDown={onMenuKeyDown}
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="context-switcher__item"
              role="menuitemradio"
              aria-checked={item.id === current}
              aria-labelledby={`${id}-${item.id}-name`}
              aria-describedby={
                item.description ? `${id}-${item.id}-text` : undefined
              }
              tabIndex={-1}
              disabled={item.disabled}
              onClick={() => pick(item)}
            >
              <span className="context-switcher__logo" aria-hidden>
                {item.logo ?? <span>X</span>}
              </span>
              <span className="context-switcher__text">
                <span
                  className="context-switcher__name"
                  id={`${id}-${item.id}-name`}
                >
                  {accented(item.name, item.accent)}
                </span>
                {item.description && (
                  <span
                    className="context-switcher__description"
                    id={`${id}-${item.id}-text`}
                  >
                    {item.description}
                  </span>
                )}
              </span>
              <span className="context-switcher__radio" aria-hidden />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
