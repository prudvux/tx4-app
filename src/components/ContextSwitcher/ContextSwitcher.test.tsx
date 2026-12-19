import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { ContextSwitcher } from './ContextSwitcher'

const items = [
  { id: 'tx', name: 'testXpert', accent: 'X', description: 'Testing' },
  { id: 'data', name: 'Test Data Management' },
  { id: 'off', name: 'Condition Monitoring', disabled: true },
  { id: 'trend', name: 'Trend Analysis' },
]

const trigger = () => screen.getByRole('button', { name: 'Switch product' })
const menu = () => screen.queryByRole('menu')
const row = (name: RegExp) => screen.getByRole('menuitemradio', { name })

describe('ContextSwitcher', () => {
  it('opens on the current product and marks it', () => {
    render(<ContextSwitcher items={items} defaultValue="data" />)
    expect(menu()).not.toBeInTheDocument()
    fireEvent.click(trigger())
    expect(trigger()).toHaveAttribute('aria-expanded', 'true')
    expect(row(/Test Data/)).toHaveAttribute('aria-checked', 'true')
    expect(row(/Test Data/)).toHaveFocus()
  })

  it('reports another product, closes and returns focus', () => {
    const onChange = vi.fn()
    render(
      <ContextSwitcher items={items} defaultValue="tx" onChange={onChange} />,
    )
    fireEvent.click(trigger())
    fireEvent.click(row(/Trend/))
    expect(onChange).toHaveBeenCalledWith('trend')
    expect(menu()).not.toBeInTheDocument()
    expect(trigger()).toHaveFocus()

    fireEvent.click(trigger())
    fireEvent.click(row(/Trend/))
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('moves by arrows, past disabled rows, and wraps', () => {
    render(<ContextSwitcher items={items} defaultValue="data" />)
    fireEvent.click(trigger())
    fireEvent.keyDown(row(/Test Data/), { key: 'ArrowDown' })
    expect(row(/Trend/)).toHaveFocus()
    fireEvent.keyDown(row(/Trend/), { key: 'ArrowDown' })
    expect(row(/testXpert/)).toHaveFocus()
    fireEvent.keyDown(row(/testXpert/), { key: 'End' })
    expect(row(/Trend/)).toHaveFocus()
  })

  it('closes on Escape, a press outside and tabbing away', () => {
    const onOpenChange = vi.fn()
    render(
      <>
        <ContextSwitcher items={items} onOpenChange={onOpenChange} />
        <button type="button">Outside</button>
      </>,
    )
    const outside = screen.getByRole('button', { name: 'Outside' })

    fireEvent.click(trigger())
    fireEvent.keyDown(row(/testXpert/), { key: 'Escape' })
    expect(menu()).not.toBeInTheDocument()
    expect(trigger()).toHaveFocus()

    fireEvent.click(trigger())
    fireEvent.pointerDown(outside)
    expect(menu()).not.toBeInTheDocument()

    fireEvent.click(trigger())
    fireEvent.focusOut(row(/testXpert/), { relatedTarget: outside })
    expect(menu()).not.toBeInTheDocument()
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
    expect(onOpenChange).toHaveBeenCalledTimes(6)
  })

  it('colours the accent and keeps the name whole', () => {
    render(<ContextSwitcher items={items} defaultOpen />)
    expect(
      document.querySelector('.context-switcher__accent'),
    ).toHaveTextContent('X')
    expect(row(/testXpert/)).toHaveAccessibleName('testXpert')
    expect(row(/testXpert/)).toHaveAccessibleDescription('Testing')
  })

  it('does not take focus when it starts open', () => {
    render(<ContextSwitcher items={items} defaultOpen />)
    expect(document.body).toHaveFocus()
  })

  it('passes ref, class and label through', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <ContextSwitcher
        ref={ref}
        className="extra"
        label="Apps"
        items={items}
        align="end"
        defaultOpen
      />,
    )
    expect(ref.current).toHaveClass('context-switcher', 'extra')
    expect(menu()).toHaveClass('context-switcher__panel--end')
    expect(menu()).toHaveAccessibleName('Apps')
  })
})
