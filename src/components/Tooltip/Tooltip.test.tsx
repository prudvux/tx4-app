import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { Tooltip } from './Tooltip'

const trigger = () => screen.getByRole('button', { name: 'Info' })
const tooltip = () => screen.queryByRole('tooltip')

const setup = () =>
  render(
    <Tooltip text="Help">
      <button type="button">Info</button>
    </Tooltip>,
  )

describe('Tooltip', () => {
  it('describes the trigger even while hidden', () => {
    setup()
    expect(tooltip()).toBeNull()
    expect(trigger()).toHaveAccessibleDescription('Help')
  })

  it('shows while the pointer is over it', () => {
    setup()
    fireEvent.pointerEnter(trigger().parentElement!)
    expect(tooltip()).toHaveTextContent('Help')
    fireEvent.pointerLeave(trigger().parentElement!)
    expect(tooltip()).toBeNull()
  })

  it('shows while the trigger has focus', () => {
    setup()
    fireEvent.focusIn(trigger())
    expect(tooltip()).toBeInTheDocument()
    fireEvent.focusOut(trigger())
    expect(tooltip()).toBeNull()
  })

  it('closes on Escape and can open again', () => {
    setup()
    fireEvent.pointerEnter(trigger().parentElement!)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(tooltip()).toBeNull()
    fireEvent.focusIn(trigger())
    expect(tooltip()).toBeInTheDocument()
  })

  it.each(['right', 'left', 'down', 'up'] as const)(
    'applies the %s direction',
    (direction) => {
      render(
        <Tooltip text="Help" direction={direction} open>
          <button type="button">Info</button>
        </Tooltip>,
      )
      expect(tooltip()).toHaveClass(`tooltip__popup--${direction}`)
    },
  )

  it('keeps an existing description, and passes ref and class through', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <>
        <span id="hint">Hint</span>
        <Tooltip text="Help" ref={ref} className="extra">
          <button type="button" aria-describedby="hint">
            Info
          </button>
        </Tooltip>
      </>,
    )
    expect(trigger()).toHaveAccessibleDescription('Hint Help')
    expect(ref.current).toHaveClass('tooltip', 'extra')
  })
})
