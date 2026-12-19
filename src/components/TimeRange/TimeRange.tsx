import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentProps,
} from 'react'
import { DatePicker, type DatePreset } from '@/components/DatePicker'
import { Icon } from '@/components/Icon'
import { TimePicker } from '@/components/TimePicker'
import './TimeRange.css'

export type TimeRangeType =
  'date' | 'time' | 'datetime' | 'single-date' | 'single-time'

/** One end of a range. A time is "HH:mm:ss", 24-hour. */
export type TimeRangePoint = { date?: Date; time?: string }

/** The single types use `start` only. */
export type TimeRangeValue = { start: TimeRangePoint; end: TimeRangePoint }

export type TimeRangeProps = Omit<
  ComponentProps<'div'>,
  'children' | 'defaultValue' | 'onChange'
> & {
  type?: TimeRangeType
  value?: TimeRangeValue
  defaultValue?: TimeRangeValue
  onChange?: (value: TimeRangeValue) => void
  startLabel?: string
  endLabel?: string
  helperText?: string
  error?: string
  disabled?: boolean
  /** The first and last selectable day. */
  min?: Date
  max?: Date
  /** Ready-made date ranges, for the date and datetime types. */
  presets?: readonly DatePreset[]
  /** How times are chosen: from a list, or from wheels. */
  timeMode?: 'dropdown' | 'scroll'
  /** The times in the list. Every quarter hour by default. */
  timeOptions?: readonly string[]
}

type Side = 'start' | 'end'
type Part = 'date' | 'time'
type Open = { side: Side; part: Part } | null

const pad = (n: number) => String(n).padStart(2, '0')

/** 16/09/26, as drawn. */
const shortDate = (d: Date) =>
  `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${pad(d.getFullYear() % 100)}`

const empty: TimeRangeValue = { start: {}, end: {} }

export function TimeRange({
  type = 'date',
  value,
  defaultValue = empty,
  onChange,
  startLabel = 'Start',
  endLabel = 'End',
  helperText,
  error,
  disabled = false,
  min,
  max,
  presets,
  timeMode = 'dropdown',
  timeOptions,
  className,
  ref,
  onBlur,
  ...rest
}: TimeRangeProps) {
  const id = useId()
  const single = type === 'single-date' || type === 'single-time'
  const parts: Part[] =
    type === 'datetime'
      ? ['date', 'time']
      : [type === 'date' || type === 'single-date' ? 'date' : 'time']

  const [own, setOwn] = useState(defaultValue)
  const current = value ?? own
  const [wanted, setWanted] = useState<Open>(null)
  const open = disabled ? null : wanted

  const root = useRef<HTMLDivElement>(null)
  const popover = useRef<HTMLDivElement>(null)
  const triggers = useRef(new Map<string, HTMLButtonElement>())
  useImperativeHandle(ref, () => root.current!, [])

  const key = open ? `${open.side}-${open.part}` : null

  // Focus moves into the picker that has just opened.
  useEffect(() => {
    if (!key) return
    popover.current
      ?.querySelector<HTMLElement>('[data-focus], [tabindex="0"]')
      ?.focus()
  }, [key])

  useEffect(() => {
    if (!key) return
    const outside = (event: Event) => {
      if (!root.current!.contains(event.target as Node)) setWanted(null)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [key])

  function change(next: TimeRangeValue) {
    setOwn(next)
    onChange?.(next)
  }

  function close() {
    if (key) triggers.current.get(key)?.focus()
    setWanted(null)
  }

  function field(side: Side) {
    const label = side === 'start' ? startLabel : endLabel
    const point = current[side]
    const describedBy =
      [helperText && `${id}-help`, error && `${id}-error`]
        .filter(Boolean)
        .join(' ') || undefined

    return (
      <div
        className="time-range__side"
        role="group"
        aria-labelledby={`${id}-${side}`}
      >
        <span className="time-range__label" id={`${id}-${side}`}>
          {label}
        </span>
        <div className="time-range__field">
          {parts.map((part) => {
            const [hours, minutes, seconds = '00'] = (point.time ?? '').split(
              ':',
            )
            const text =
              part === 'date'
                ? point.date && shortDate(point.date)
                : point.time && `${hours}:${minutes}`
            const placeholder =
              type === 'single-date'
                ? 'dd/mm/yy'
                : part === 'date'
                  ? 'Select Date'
                  : 'Select Time'
            const spoken = point.time ? `${text}:${seconds}` : undefined
            return (
              <button
                key={part}
                ref={(element) => {
                  if (element) {
                    triggers.current.set(`${side}-${part}`, element)
                  }
                }}
                type="button"
                className="time-range__trigger"
                disabled={disabled}
                data-empty={!text || undefined}
                aria-label={`${label} ${part}: ${(part === 'time' ? spoken : text) ?? placeholder}`}
                aria-describedby={describedBy}
                aria-haspopup="dialog"
                aria-expanded={key === `${side}-${part}`}
                onClick={() =>
                  setWanted(key === `${side}-${part}` ? null : { side, part })
                }
              >
                {type === 'single-time' ? (
                  <span className="time-range__value time-range__segments">
                    <span>{hours || 'hh'}</span>
                    <span>:</span>
                    <span>{minutes || 'mm'}</span>
                    <span>:</span>
                    <span>{point.time ? seconds : 'ss'}</span>
                  </span>
                ) : (
                  <>
                    <span className="time-range__value">
                      {text ?? placeholder}
                    </span>
                    {part === 'time' && (
                      <span className="time-range__value time-range__seconds">
                        :{seconds}
                      </span>
                    )}
                  </>
                )}
                <Icon name={part === 'date' ? 'time/calendar' : 'time/clock'} />
              </button>
            )
          })}
          <button
            type="button"
            className="time-range__clear"
            aria-label={`Clear ${label.toLowerCase()}`}
            disabled={disabled || (!point.date && !point.time)}
            onClick={() => {
              change({ ...current, [side]: {} })
              setWanted(null)
              triggers.current.get(`${side}-${parts[0]}`)?.focus()
            }}
          >
            <Icon name="math/times" size="small" />
          </button>
        </div>
      </div>
    )
  }

  function picker({ side, part }: NonNullable<Open>) {
    if (part === 'time') {
      return (
        <TimePicker
          key={side}
          mode={timeMode}
          options={timeOptions}
          value={current[side].time ?? null}
          onConfirm={(time) => {
            change({ ...current, [side]: { ...current[side], time } })
            close()
          }}
          onCancel={close}
        />
      )
    }
    const start = current.start.date
    const end = current.end.date
    if (single) {
      return (
        <DatePicker
          value={start ?? null}
          min={min}
          max={max}
          onConfirm={(date) => {
            change({ ...current, start: { ...current.start, date } })
            close()
          }}
          onCancel={close}
        />
      )
    }
    return (
      <DatePicker
        mode="range"
        value={start && end ? { start, end } : null}
        defaultMonth={start ?? end}
        presets={presets}
        min={min}
        max={max}
        onConfirm={(range) => {
          change({
            start: { ...current.start, date: range.start },
            end: { ...current.end, date: range.end },
          })
          close()
        }}
        onCancel={close}
      />
    )
  }

  return (
    <div
      {...rest}
      ref={root}
      className={[
        'time-range',
        `time-range--${type}`,
        error && 'time-range--error',
        disabled && 'time-range--disabled',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onBlur={(event) => {
        onBlur?.(event)
        // Tabbing away closes. A lost focus with no new home does not.
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next)) setWanted(null)
      }}
    >
      <div className="time-range__fields">
        {field('start')}
        {!single && (
          <>
            <span className="time-range__separator" aria-hidden>
              →
            </span>
            {field('end')}
          </>
        )}
      </div>
      {(helperText || error) && (
        <div className="time-range__support">
          {helperText && <span id={`${id}-help`}>{helperText}</span>}
          {error && (
            <span className="time-range__error" id={`${id}-error`}>
              {error}
            </span>
          )}
        </div>
      )}
      {open && (
        <div
          ref={popover}
          className={`time-range__popover time-range__popover--${open.part}`}
          role="dialog"
          aria-label={
            open.part === 'time'
              ? `${open.side === 'start' ? startLabel : endLabel} time`
              : single
                ? `${startLabel} date`
                : 'Date range'
          }
        >
          {picker(open)}
        </div>
      )}
    </div>
  )
}
