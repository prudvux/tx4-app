import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { OptionsMenu } from './OptionsMenu'

const options = [
  { id: 'series', label: 'Series' },
  { id: 'off', label: 'Off', disabled: true },
  { id: 'program', label: 'Program' },
]

const setup = () => {
  const onSelect = vi.fn()
  render(
    <OptionsMenu label="Create" options={options} onSelect={onSelect}>
      {(trigger) => <button {...trigger}>Open</button>}
    </OptionsMenu>,
  )
  const trigger = screen.getByRole('button', { name: 'Open' })
  return { onSelect, trigger }
}
const item = (name: string) => screen.getByRole('menuitem', { name })
const menu = () => screen.queryByRole('menu')
const key = (name: string) =>
  fireEvent.keyDown(document.activeElement!, { key: name })

describe('OptionsMenu', () => {
  it('opens on the body, focuses the first option, and closes again', () => {
    const { trigger } = setup()
    expect(menu()).toBeNull()
    fireEvent.click(trigger)
    expect(menu()!.parentElement).toBe(document.body)
    expect(menu()!.getAttribute('aria-label')).toBe('Create')
    expect(trigger.getAttribute('aria-expanded')).toBe('true')
    expect(document.activeElement).toBe(item('Series'))
    fireEvent.click(trigger)
    expect(menu()).toBeNull()
  })

  it('reports the option picked and returns focus', () => {
    const { trigger, onSelect } = setup()
    fireEvent.click(trigger)
    fireEvent.click(item('Program'))
    expect(onSelect).toHaveBeenCalledWith('program')
    expect(menu()).toBeNull()
    expect(document.activeElement).toBe(trigger)
  })

  it('moves with the arrows, skipping disabled options, and wraps', () => {
    const { trigger } = setup()
    fireEvent.click(trigger)
    key('ArrowDown')
    expect(document.activeElement).toBe(item('Program'))
    key('ArrowDown')
    expect(document.activeElement).toBe(item('Series'))
    key('End')
    expect(document.activeElement).toBe(item('Program'))
  })

  it.each(['Escape', 'Tab'])('closes on %s', (name) => {
    const { trigger } = setup()
    fireEvent.click(trigger)
    key(name)
    expect(menu()).toBeNull()
    expect(document.activeElement).toBe(trigger)
  })

  it('closes on a press outside, but not inside', () => {
    const { trigger } = setup()
    fireEvent.click(trigger)
    fireEvent.pointerDown(item('Series'))
    expect(menu()).toBeTruthy()
    fireEvent.pointerDown(document.body)
    expect(menu()).toBeNull()
  })
})
