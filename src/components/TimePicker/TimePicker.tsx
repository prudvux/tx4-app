import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
} from 'react'
import { Button } from '@/components/Button'
import { TimeColumn } from './TimeColumn'
import {
  formatTime,
  parseTime,
  quarterHours,
  twelveHour,
  type TimeParts,
} from './time'
import './TimePicker.css'

export type TimePickerProps = Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue' | 'onChange'
> & {
  mode?: 'scroll' | 'dropdown'
  /** "HH:mm" or "HH:mm:ss", 24-hour. */
  value?: string | null
  defaultValue?: string | null
  /** Called with "HH:mm:ss": by Confirm, or by picking from the dropdown. */
  onConfirm?: (value: string) => void
  /** Cancel or Escape. */
  onCancel?: () => void
  /** The times listed by the dropdown. Every quarter hour by default. */
  options?: readonly string[]
  cancelLabel?: string
  confirmLabel?: string
}

const columns = [
  { label: 'Hour', name: 'hour', count: 24, page: 6 },
  { label: 'Min', name: 'minute', count: 60, page: 10 },
  { label: 'Sec', name: 'second', count: 60, page: 10 },
]

const normalise = (time: string | null | undefined) =>
  time ? formatTime(parseTime(time)) : null

const now = (): TimeParts => {
  const date = new Date()
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
}

export function TimePicker({
  mode = 'scroll',
  value,
  defaultValue,
  onConfirm,
  onCancel,
  options = quarterHours,
  cancelLabel = 'Cancel',
  confirmLabel = 'Confirm',
  className,
  onKeyDown,
  ...rest
}: TimePickerProps) {
  const [saved, setSaved] = useState(() => normalise(value ?? defaultValue))
  const committed = value === undefined ? saved : normalise(value)

  // What the wheels show. With no value they start at the present time.
  const [draft, setDraft] = useState<TimeParts>(() =>
    committed ? parseTime(committed) : now(),
  )
  const [seen, setSeen] = useState(committed)
  // A new value from outside replaces the choice being made.
  if (seen !== committed) {
    setSeen(committed)
    if (committed) setDraft(parseTime(committed))
  }

  function commit(time: string) {
    setSaved(time)
    onConfirm?.(time)
  }

  function cancel() {
    if (committed) setDraft(parseTime(committed))
    onCancel?.()
  }

  return (
    <div
      role="group"
      aria-label="Choose time"
      {...rest}
      className={['time-picker', `time-picker--${mode}`, className]
        .filter(Boolean)
        .join(' ')}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || event.key !== 'Escape') return
        event.preventDefault()
        cancel()
      }}
    >
      {mode === 'dropdown' ? (
        <TimeList options={options} selected={committed} onPick={commit} />
      ) : (
        <>
          <div className="time-picker__header">Time</div>
          <div className="time-picker__columns">
            {columns.map((column, i) => (
              <TimeColumn
                key={column.name}
                {...column}
                value={draft[i]}
                onStep={(places) =>
                  setDraft((current) => {
                    const next: TimeParts = [...current]
                    next[i] =
                      (((current[i] + places) % column.count) + column.count) %
                      column.count
                    return next
                  })
                }
                onEnter={() => commit(formatTime(draft))}
              />
            ))}
          </div>
          <div className="time-picker__footer">
            <Button severity="tertiary" size="small" onClick={cancel}>
              {cancelLabel}
            </Button>
            <Button size="small" onClick={() => commit(formatTime(draft))}>
              {confirmLabel}
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

type TimeListProps = {
  options: readonly string[]
  selected: string | null
  onPick: (time: string) => void
}

function TimeList({ options, selected, onPick }: TimeListProps) {
  const list = useRef<HTMLDivElement>(null)
  const times = options.map((option) => formatTime(parseTime(option)))
  // The one row that Tab reaches.
  const [active, setActive] = useState(() =>
    Math.max(0, times.indexOf(selected ?? '')),
  )
  const tabRow = Math.min(active, times.length - 1)

  // Opens with the chosen time in the middle, without scrolling the page.
  useEffect(() => {
    const element = list.current!
    const row = element.querySelector<HTMLElement>('[aria-selected="true"]')
    if (row) {
      element.scrollTop =
        row.offsetTop - (element.clientHeight - row.offsetHeight) / 2
    }
  }, [])

  function move(event: KeyboardEvent, from: number) {
    const to = {
      ArrowUp: from - 1,
      ArrowDown: from + 1,
      Home: 0,
      End: times.length - 1,
    }[event.key]
    if (to === undefined) return
    event.preventDefault()
    const rows = list.current!.querySelectorAll('button')
    rows[to]?.focus()
  }

  return (
    <div
      ref={list}
      className="time-picker__list"
      role="listbox"
      aria-label="Times"
    >
      {times.map((time, i) => (
        <button
          key={time}
          type="button"
          className="time-picker__option"
          role="option"
          aria-selected={time === selected}
          tabIndex={i === tabRow ? 0 : -1}
          onFocus={() => setActive(i)}
          onKeyDown={(event) => move(event, i)}
          onClick={() => onPick(time)}
        >
          <span>{twelveHour(time)}</span>
        </button>
      ))}
    </div>
  )
}
