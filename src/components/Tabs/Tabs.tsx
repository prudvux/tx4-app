import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import './Tabs.css'

export type Tab = {
  value: string
  label: ReactNode
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  /** Shown but not selectable. It can still take focus. */
  disabled?: boolean
  /** The panel for this tab. Leave out to render panels yourself. */
  content?: ReactNode
}

export type TabsProps = Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue' | 'onChange' | 'aria-label' | 'aria-labelledby'
> & {
  tabs: readonly Tab[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** `manual`: arrows only move focus; Enter or Space selects. */
  activation?: 'automatic' | 'manual'
} & ( // The tab list needs a name.
    | { 'aria-label': string; 'aria-labelledby'?: string }
    | { 'aria-label'?: string; 'aria-labelledby': string }
  )

export function Tabs({
  tabs,
  value,
  defaultValue,
  onValueChange,
  activation = 'automatic',
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
  ...props
}: TabsProps) {
  const id = useId()
  const [picked, setPicked] = useState(defaultValue)
  const list = useRef<HTMLDivElement>(null)

  const selected =
    value ?? picked ?? (tabs.find((tab) => !tab.disabled) ?? tabs[0])?.value
  const selectedIndex = tabs.findIndex((tab) => tab.value === selected)
  const panel = tabs[selectedIndex]?.content
  // With no match, the first tab keeps the list reachable by keyboard.
  const tabStop = Math.max(selectedIndex, 0)

  const button = (index: number) =>
    list.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index]

  // Scrolls only the list, so that the page does not move.
  useEffect(() => {
    const box = list.current
    const tab = box?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (!box || !tab) return
    const before = tab.offsetLeft - box.offsetLeft
    const after = before + tab.offsetWidth - box.clientWidth
    if (box.scrollLeft > before) box.scrollLeft = before
    else if (box.scrollLeft < after) box.scrollLeft = after
  }, [selected])

  const select = (tab: Tab) => {
    if (tab.disabled || tab.value === selected) return
    setPicked(tab.value)
    onValueChange?.(tab.value)
  }

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = tabs.length - 1
    const target = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }[event.key]
    if (target === undefined) return
    event.preventDefault()
    button(target)?.focus()
    if (activation === 'automatic') select(tabs[target]!)
  }

  return (
    <div {...props} className={['tabs', className].filter(Boolean).join(' ')}>
      <div
        ref={list}
        className="tabs__list"
        role="tablist"
        aria-label={ariaLabel}
        aria-labelledby={labelledBy}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            className="tabs__tab"
            aria-selected={index === selectedIndex}
            aria-controls={
              index === selectedIndex && panel ? `${id}-panel` : undefined
            }
            aria-disabled={tab.disabled || undefined}
            tabIndex={index === tabStop ? 0 : -1}
            onClick={() => select(tab)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {tab.leftIcon && (
              <span className="tabs__icon" aria-hidden="true">
                {tab.leftIcon}
              </span>
            )}
            <span
              className="tabs__label"
              // The full text, for when it is cut off.
              title={typeof tab.label === 'string' ? tab.label : undefined}
            >
              {tab.label}
            </span>
            {tab.rightIcon && (
              <span className="tabs__icon" aria-hidden="true">
                {tab.rightIcon}
              </span>
            )}
          </button>
        ))}
      </div>
      {panel && (
        <div
          className="tabs__panel"
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${selectedIndex}`}
          tabIndex={0}
        >
          {panel}
        </div>
      )}
    </div>
  )
}
