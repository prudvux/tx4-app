import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
} from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import {
  addDays,
  addMonths,
  day,
  isSameDay,
  isSameMonth,
  startOfDay,
  weekNumber,
  weeksOf,
  type DateRange,
} from './dates'
import './DatePicker.css'

export type DatePreset = {
  label: string
  /** The dates in words, shown under the label. */
  description: string
  range: DateRange
}

export type DatePickerView = 'calendar' | 'month' | 'year'

type BaseProps = Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue' | 'onChange'
> & {
  /** The first selectable day. */
  min?: Date
  /** The last selectable day. */
  max?: Date
  /** The month shown when nothing is selected. Today's by default. */
  defaultMonth?: Date
  defaultView?: DatePickerView
  /** Cancel or Escape: the choice goes back to `value`. */
  onCancel?: () => void
  cancelLabel?: string
  confirmLabel?: string
}

export type DatePickerProps = BaseProps &
  (
    | {
        mode?: 'single'
        value?: Date | null
        defaultValue?: Date | null
        /** Called by Confirm. */
        onConfirm?: (value: Date) => void
        presets?: never
      }
    | {
        mode: 'range'
        value?: DateRange | null
        defaultValue?: DateRange | null
        onConfirm?: (value: DateRange) => void
        /** Ready-made ranges offered under the calendars. */
        presets?: readonly DatePreset[]
      }
  )

type Choice = { start: Date; end: Date | null } | null

const format = (options: Intl.DateTimeFormatOptions) => {
  const formatter = new Intl.DateTimeFormat('en-US', options)
  return (d: Date) => formatter.format(d)
}
const monthName = format({ month: 'long' })
const shortMonth = format({ month: 'short' })
const fullDate = format({ dateStyle: 'full' })

const weekdays = [
  ['Su', 'Sunday'],
  ['Mo', 'Monday'],
  ['Tu', 'Tuesday'],
  ['We', 'Wednesday'],
  ['Th', 'Thursday'],
  ['Fr', 'Friday'],
  ['Sa', 'Saturday'],
]

// Nine years fill the design's three columns.
const yearsPerPage = 9
const pageStart = (year: number) =>
  year - ((((year - 2019) % yearsPerPage) + yearsPerPage) % yearsPerPage)

const toChoice = (value: Date | DateRange | null | undefined): Choice => {
  if (!value) return null
  if (value instanceof Date) {
    return { start: startOfDay(value), end: startOfDay(value) }
  }
  return { start: startOfDay(value.start), end: startOfDay(value.end) }
}

export function DatePicker(props: DatePickerProps) {
  const {
    mode = 'single',
    value,
    defaultValue,
    onConfirm: _onConfirm, // read from props, which narrows its type
    presets,
    min,
    max,
    defaultMonth,
    defaultView = 'calendar',
    onCancel,
    cancelLabel = 'Cancel',
    confirmLabel = 'Confirm',
    className,
    onKeyDown,
    ref,
    ...rest
  } = props
  const range = mode === 'range'

  const [saved, setSaved] = useState(() => toChoice(value ?? defaultValue))
  const committed = value === undefined ? saved : toChoice(value)
  const committedKey = committed
    ? `${committed.start.getTime()}-${committed.end?.getTime()}`
    : ''

  const [draft, setDraft] = useState(committed)
  const [seen, setSeen] = useState(committedKey)
  const [focused, setFocused] = useState(() =>
    startOfDay(committed?.start ?? defaultMonth ?? new Date()),
  )
  // The first month on show; a range shows the next one too.
  const [month, setMonth] = useState(focused)
  const [view, setView] = useState<{ name: DatePickerView; panel: number }>({
    name: defaultView,
    panel: 0,
  })

  // A new value from outside replaces the choice being made.
  if (seen !== committedKey) {
    setSeen(committedKey)
    setDraft(committed)
    if (committed) {
      setMonth(committed.start)
      setFocused(committed.start)
    }
  }

  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => root.current!, [])

  const wantsFocus = useRef(false)
  useEffect(() => {
    if (!wantsFocus.current) return
    wantsFocus.current = false
    root.current?.querySelector<HTMLElement>('[data-focus]')?.focus()
  })

  const months = range ? [month, addMonths(month, 1)] : [month]
  const onShow = (d: Date) => months.some((m) => isSameMonth(m, d))
  // The one day that Tab reaches.
  const tabDay = onShow(focused)
    ? focused
    : day(month.getFullYear(), month.getMonth(), 1)

  const tooEarly = (d: Date) => min !== undefined && d < startOfDay(min)
  const tooLate = (d: Date) => max !== undefined && d > startOfDay(max)

  function showMonth(next: Date) {
    setMonth(next)
    setFocused(next)
  }

  function pick(d: Date) {
    setFocused(d)
    if (!range) return setDraft({ start: d, end: d })
    if (!draft || draft.end) return setDraft({ start: d, end: null })
    setDraft(
      d < draft.start
        ? { start: d, end: draft.start }
        : { start: draft.start, end: d },
    )
  }

  function confirm() {
    if (!draft?.end) return
    setSaved(draft)
    if (props.mode === 'range') {
      props.onConfirm?.({ start: draft.start, end: draft.end })
    } else {
      props.onConfirm?.(draft.start)
    }
  }

  function cancel() {
    setDraft(committed)
    setView({ name: 'calendar', panel: 0 })
    onCancel?.()
  }

  function open(name: DatePickerView, panel: number) {
    wantsFocus.current = true
    setView({ name, panel })
  }

  function moveDay(event: KeyboardEvent, from: Date) {
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(from, -1),
      ArrowRight: () => addDays(from, 1),
      ArrowUp: () => addDays(from, -7),
      ArrowDown: () => addDays(from, 7),
      Home: () => addDays(from, -from.getDay()),
      End: () => addDays(from, 6 - from.getDay()),
      PageUp: () => addMonths(from, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(from, event.shiftKey ? 12 : 1),
    }
    const to = moves[event.key]?.()
    if (!to) return
    event.preventDefault()
    if (tooEarly(to) || tooLate(to)) return
    wantsFocus.current = true
    setFocused(to)
    if (!onShow(to)) {
      // A range keeps the new day in the calendar it was heading for.
      setMonth(range && to > from ? addMonths(to, -1) : to)
    }
  }

  /** Arrow keys in the three-column month and year lists. */
  function moveInList(event: KeyboardEvent<HTMLDivElement>) {
    const step = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -3,
      ArrowDown: 3,
    }[event.key]
    if (!step) return
    event.preventDefault()
    const items = [...event.currentTarget.querySelectorAll('button')]
    const at = items.indexOf(event.target as HTMLButtonElement)
    items[at + step]?.focus()
  }

  const arrow = (direction: -1 | 1, label: string, onClick: () => void) => (
    <Button
      severity="tertiary"
      size="small"
      iconOnly
      className="date-picker__arrow"
      aria-label={label}
      onClick={onClick}
      icon={
        <Icon
          name={direction < 0 ? 'arrows/chevron-left' : 'arrows/chevron-right'}
          size="small"
        />
      }
    />
  )

  const title = (label: string, name: DatePickerView, panel: number) => (
    <button
      type="button"
      className="date-picker__title"
      // The visible text first, so that it can be said to voice control.
      aria-label={`${label}, choose ${name}`}
      onClick={() => open(name, panel)}
    >
      {label}
    </button>
  )

  function header(shown: Date, panel: number, kind: DatePickerView) {
    const year = shown.getFullYear()
    const first = pageStart(year)
    const step = { calendar: 1, month: 12, year: 12 * yearsPerPage }[kind]
    const unit = { calendar: 'month', month: 'year', year: 'years' }[kind]
    const move = (direction: number) =>
      showMonth(addMonths(month, direction * step))
    return (
      <div className="date-picker__header">
        {arrow(-1, `Previous ${unit}`, () => move(-1))}
        <div className="date-picker__titles" aria-live="polite">
          {kind === 'calendar' && title(monthName(shown), 'month', panel)}
          {kind !== 'year' && title(String(year), 'year', panel)}
          {kind === 'year' && (
            <span className="date-picker__heading">
              {`${first}-${first + yearsPerPage - 1}`}
            </span>
          )}
        </div>
        {arrow(1, `Next ${unit}`, () => move(1))}
      </div>
    )
  }

  function calendar(shown: Date, panel: number) {
    return (
      <div className="date-picker__month" key={panel}>
        {header(shown, panel, 'calendar')}
        <table
          className="date-picker__grid"
          role="grid"
          aria-label={`${monthName(shown)} ${shown.getFullYear()}`}
          aria-multiselectable={range || undefined}
        >
          <thead>
            <tr>
              <th className="date-picker__week" scope="col" abbr="Week">
                Wk
              </th>
              {weekdays.map(([short, long]) => (
                <th key={short} scope="col" abbr={long}>
                  {short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeksOf(shown).map((week) => (
              <tr key={week[0].getTime()}>
                <th className="date-picker__week" scope="row">
                  {weekNumber(week)}
                </th>
                {week.map((d) => {
                  const outside = !isSameMonth(d, shown)
                  const start = draft && isSameDay(d, draft.start)
                  const end = draft?.end && isSameDay(d, draft.end)
                  const inRange =
                    range &&
                    !outside &&
                    draft?.end &&
                    !isSameDay(draft.start, draft.end) &&
                    d >= draft.start &&
                    d <= draft.end
                  const selected = !outside && Boolean(start || end || inRange)
                  return (
                    <td
                      key={d.getTime()}
                      className={inRange ? 'date-picker__in-range' : undefined}
                      aria-selected={outside ? undefined : selected}
                    >
                      {outside ? (
                        // Another month's day: for orientation only.
                        <span className="date-picker__outside" aria-hidden>
                          {d.getDate()}
                        </span>
                      ) : (
                        <button
                          type="button"
                          className={`date-picker__day${start || end ? ' date-picker__day--selected' : ''}`}
                          tabIndex={isSameDay(d, tabDay) ? 0 : -1}
                          data-focus={isSameDay(d, tabDay) || undefined}
                          aria-label={fullDate(d)}
                          aria-current={
                            isSameDay(d, new Date()) ? 'date' : undefined
                          }
                          disabled={tooEarly(d) || tooLate(d)}
                          onClick={() => pick(d)}
                          onKeyDown={(event) => moveDay(event, d)}
                        >
                          {d.getDate()}
                        </button>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  function list(kind: 'month' | 'year') {
    const shown = months[view.panel] ?? month
    const year = shown.getFullYear()
    const items =
      kind === 'month'
        ? Array.from({ length: 12 }, (_, i) => {
            const first = day(year, i, 1)
            return {
              label: shortMonth(first),
              date: first,
              current: i === shown.getMonth(),
              disabled: tooEarly(day(year, i + 1, 0)) || tooLate(first),
            }
          })
        : Array.from({ length: yearsPerPage }, (_, i) => {
            const y = pageStart(year) + i
            return {
              label: String(y),
              date: day(y, shown.getMonth(), 1),
              current: y === year,
              disabled: tooEarly(day(y, 11, 31)) || tooLate(day(y, 0, 1)),
            }
          })
    return (
      <div className="date-picker__month">
        {header(shown, view.panel, kind)}
        <div
          className="date-picker__list"
          role="group"
          aria-label={kind === 'month' ? 'Months' : 'Years'}
          onKeyDown={moveInList}
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              className="date-picker__item"
              aria-pressed={item.current}
              data-focus={item.current || undefined}
              disabled={item.disabled}
              onClick={() => {
                // The chosen month goes into the calendar it was opened from.
                showMonth(addMonths(item.date, -view.panel))
                open('calendar', view.panel)
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    )
  }

  const calendarView = view.name === 'calendar'

  return (
    <div
      role="group"
      aria-label={range ? 'Choose date range' : 'Choose date'}
      {...rest}
      ref={root}
      className={[
        'date-picker',
        range && calendarView && 'date-picker--range',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || event.key !== 'Escape') return
        event.preventDefault()
        // Escape leaves a list first, then the picker.
        if (calendarView) cancel()
        else open('calendar', view.panel)
      }}
    >
      {view.name === 'calendar' ? (
        <div className="date-picker__months">{months.map(calendar)}</div>
      ) : (
        list(view.name)
      )}
      {calendarView && presets && presets.length > 0 && (
        <div className="date-picker__presets">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className="date-picker__preset"
              aria-pressed={Boolean(
                draft?.end &&
                isSameDay(draft.start, preset.range.start) &&
                isSameDay(draft.end, preset.range.end),
              )}
              disabled={
                tooEarly(preset.range.start) || tooLate(preset.range.end)
              }
              onClick={() => {
                setDraft(toChoice(preset.range))
                showMonth(startOfDay(preset.range.start))
              }}
            >
              <strong>{preset.label}</strong>
              <span>{preset.description}</span>
            </button>
          ))}
        </div>
      )}
      {calendarView && (
        <div className="date-picker__footer">
          <Button severity="tertiary" size="small" onClick={cancel}>
            {cancelLabel}
          </Button>
          <Button size="small" disabled={!draft?.end} onClick={confirm}>
            {confirmLabel}
          </Button>
        </div>
      )}
    </div>
  )
}
