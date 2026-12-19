import { useEffect, useId, useRef, type KeyboardEvent } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'

type TimeColumnProps = {
  /** Visible heading. */
  label: string
  /** Name used by assistive technology. */
  name: string
  /** How many values there are, from 0. */
  count: number
  value: number
  /** How far Page Up and Page Down jump. */
  page: number
  /** Moves by a number of places, wrapping round. */
  onStep: (places: number) => void
  onEnter: () => void
}

/** One wheel of the scroll picker: the chosen value with two either side. */
export function TimeColumn({
  label,
  name,
  count,
  value,
  page,
  onStep,
  onEnter,
}: TimeColumnProps) {
  const id = useId()
  const list = useRef<HTMLDivElement>(null)
  const step = useRef(onStep)
  const wrap = (n: number) => ((n % count) + count) % count

  useEffect(() => {
    step.current = onStep
  })

  // Not onWheel: React's listener cannot stop the page scrolling.
  useEffect(() => {
    const element = list.current!
    let travelled = 0
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      // A mouse may report lines, a trackpad many small distances.
      travelled += event.deltaY * (event.deltaMode === 1 ? 40 : 1)
      const places = Math.trunc(travelled / 40)
      if (!places) return
      travelled = 0
      step.current(Math.sign(places))
    }
    element.addEventListener('wheel', onWheel, { passive: false })
    return () => element.removeEventListener('wheel', onWheel)
  }, [])

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      event.preventDefault()
      return onEnter()
    }
    const places = {
      ArrowUp: -1,
      ArrowDown: 1,
      PageUp: -page,
      PageDown: page,
      Home: -value,
      End: count - 1 - value,
    }[event.key]
    if (places === undefined) return
    event.preventDefault()
    onStep(places)
  }

  const arrow = (places: -1 | 1) => (
    <Button
      severity="tertiary"
      size="small"
      iconOnly
      className="time-picker__arrow"
      aria-label={`${places < 0 ? 'Previous' : 'Next'} ${name}`}
      // The list itself takes the arrow keys.
      tabIndex={-1}
      onClick={() => onStep(places)}
      icon={
        <Icon
          name={places < 0 ? 'arrows/chevron-up' : 'arrows/chevron-down'}
          size="small"
        />
      }
    />
  )

  return (
    <div className="time-picker__column">
      <span aria-hidden>{label}</span>
      <div className="time-picker__wheel">
        {arrow(-1)}
        <div
          ref={list}
          className="time-picker__values"
          role="listbox"
          tabIndex={0}
          aria-label={name}
          aria-activedescendant={`${id}-${value}`}
          onKeyDown={onKeyDown}
        >
          {[-2, -1, 0, 1, 2].map((offset) => {
            const n = wrap(value + offset)
            return (
              <div
                key={n}
                id={`${id}-${n}`}
                className={`time-picker__value time-picker__value--${Math.abs(offset)}`}
                role="option"
                aria-selected={offset === 0}
                aria-posinset={n + 1}
                aria-setsize={count}
                onClick={() => onStep(offset)}
              >
                {String(n).padStart(2, '0')}
              </div>
            )
          })}
        </div>
        {arrow(1)}
      </div>
    </div>
  )
}
