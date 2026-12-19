import {
  type CSSProperties,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { createPortal } from 'react-dom'
import './OptionsMenu.css'

export type OptionsMenuOption = {
  id: string
  label: string
  disabled?: boolean
  /** Drawn in red, for actions such as delete. */
  danger?: boolean
  /** Draws a line above this option. */
  separated?: boolean
}

/** Spread these onto the button that opens the menu. */
export type OptionsMenuTriggerProps = {
  ref: Ref<HTMLButtonElement>
  'aria-haspopup': 'menu'
  'aria-expanded': boolean
  'aria-controls': string | undefined
  onClick: () => void
}

export type OptionsMenuProps = {
  /** Names the menu for screen readers. */
  label: string
  options: readonly OptionsMenuOption[]
  /**
   * `right`: beside the button, tops aligned. `bottom-end`: under it, right
   * edges aligned, or above it when there is no room below.
   */
  placement?: 'right' | 'bottom-end'
  onSelect?: (id: string) => void
  /** Draws the button. `open` helps to hide things such as its tooltip. */
  children: (trigger: OptionsMenuTriggerProps, open: boolean) => ReactNode
}

/**
 * A short list of commands, opened by a button, to the right of it. It is put
 * on the body so that no scrolling or clipping parent can hide it.
 */
export function OptionsMenu({
  label,
  options,
  placement = 'right',
  onSelect,
  children,
}: OptionsMenuProps) {
  const id = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  // Where the menu is, and with it whether the menu is open.
  const [position, setPosition] = useState<CSSProperties>()
  const open = position !== undefined

  const items = () => [
    ...(menu.current?.querySelectorAll<HTMLButtonElement>(
      'button:not(:disabled)',
    ) ?? []),
  ]

  useEffect(() => {
    if (!open) return
    items()[0]?.focus()

    const dismiss = () => setPosition(undefined)
    const outside = (event: Event) => {
      const target = event.target as Node
      // The trigger closes the menu itself.
      if (menu.current?.contains(target) || trigger.current?.contains(target))
        return
      dismiss()
    }
    document.addEventListener('pointerdown', outside)
    // The menu would be left behind if its button moved.
    window.addEventListener('resize', dismiss)
    window.addEventListener('scroll', outside, true)
    return () => {
      document.removeEventListener('pointerdown', outside)
      window.removeEventListener('resize', dismiss)
      window.removeEventListener('scroll', outside, true)
    }
  }, [open])

  function close() {
    setPosition(undefined)
    trigger.current?.focus()
  }

  function toggle() {
    if (open) return close()
    const button = trigger.current!.getBoundingClientRect()
    if (placement === 'right') {
      setPosition({
        top: button.top,
        '--options-menu-left': `${button.right}px`,
      } as CSSProperties)
      return
    }
    const height = options.length * 41 + 40 // Near enough to pick a side.
    const right = window.innerWidth - button.right
    setPosition(
      button.bottom + height > window.innerHeight
        ? { bottom: window.innerHeight - button.top + 4, right }
        : { top: button.bottom + 4, right },
    )
  }

  function onKeyDown(event: KeyboardEvent) {
    // Focus goes back to the button, and Tab carries on from there.
    if (event.key === 'Tab') return close()
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      return close()
    }
    const all = items()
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
    <>
      {children(
        {
          ref: trigger,
          'aria-haspopup': 'menu',
          'aria-expanded': open,
          'aria-controls': open ? id : undefined,
          onClick: toggle,
        },
        open,
      )}
      {position &&
        createPortal(
          <div
            ref={menu}
            id={id}
            className={`options-menu options-menu--${placement}`}
            role="menu"
            aria-label={label}
            style={position}
            // React bubbles portal events to whatever holds the button.
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              event.stopPropagation()
              onKeyDown(event)
            }}
          >
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                className={[
                  'options-menu__item',
                  option.danger && 'options-menu__item--danger',
                  option.separated && 'options-menu__item--separated',
                ]
                  .filter(Boolean)
                  .join(' ')}
                role="menuitem"
                tabIndex={-1}
                disabled={option.disabled}
                onClick={() => {
                  close()
                  onSelect?.(option.id)
                }}
              >
                <span className="options-menu__label">{option.label}</span>
              </button>
            ))}
          </div>,
          document.body,
        )}
    </>
  )
}
