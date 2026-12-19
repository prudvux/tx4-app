import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Toolbar } from './Toolbar'
import type { ToolbarTestState } from './toolbarActions'

const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>('button', { name })

const actionLabels = [
  'Zero The Force',
  'Start Position',
  'Back',
  'Xtens Light On',
  'User Swap',
  'Save As',
  'Export',
  'Evaluate',
  'Print',
  'Record',
]

const enabledActions = () =>
  actionLabels.filter((label) => !button(label).disabled)

describe('Toolbar', () => {
  it('is a named group holding every action in order', () => {
    render(<Toolbar />)
    const group = screen.getByRole('group', { name: 'Machine controls' })
    const names = [...group.querySelectorAll('button')].map(
      (element) => element.getAttribute('aria-label') ?? element.textContent,
    )
    expect(names).toEqual([
      'Hide toolbar',
      ...actionLabels.slice(0, 5),
      'Start',
      'Stop',
      ...actionLabels.slice(5),
    ])
  })

  it.each<[ToolbarTestState, boolean, boolean, string[]]>([
    ['idle', false, false, ['Zero The Force', 'Print']],
    ['ready', true, false, actionLabels.filter((l) => l !== 'Evaluate')],
    ['running', false, true, ['Xtens Light On', 'User Swap', 'Record']],
  ])('enables the %s controls', (testState, start, stop, actions) => {
    render(<Toolbar testState={testState} />)
    expect(!button('Start').disabled).toBe(start)
    expect(!button('Stop').disabled).toBe(stop)
    expect(enabledActions()).toEqual(actions)
  })

  it('reports actions, start and stop, but not from disabled buttons', () => {
    const onAction = vi.fn()
    const onStart = vi.fn()
    const onStop = vi.fn()
    const props = { onAction, onStart, onStop }
    const { rerender } = render(<Toolbar testState="ready" {...props} />)
    fireEvent.click(button('Start'))
    fireEvent.click(button('Stop'))
    fireEvent.click(button('Export'))
    fireEvent.click(button('Evaluate'))
    expect(onStart).toHaveBeenCalledTimes(1)
    expect(onStop).not.toHaveBeenCalled()
    expect(onAction.mock.calls).toEqual([['export']])

    rerender(<Toolbar testState="running" {...props} />)
    fireEvent.click(button('Stop'))
    expect(onStop).toHaveBeenCalledTimes(1)
  })

  it('collapses to the handle and expands again', () => {
    const onCollapsedChange = vi.fn()
    render(<Toolbar onCollapsedChange={onCollapsedChange} />)
    fireEvent.click(button('Hide toolbar'))
    expect(screen.queryByRole('button', { name: 'Start' })).toBeNull()
    expect(button('Show toolbar').getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(button('Show toolbar'))
    expect(button('Start')).toBeTruthy()
    expect(onCollapsedChange.mock.calls).toEqual([[true], [false]])
  })

  it('stays as told when collapsed is controlled', () => {
    render(<Toolbar collapsed />)
    fireEvent.click(button('Show toolbar'))
    expect(button('Show toolbar')).toBeTruthy()
  })

  it('accepts its own actions and native props', () => {
    render(
      <Toolbar
        className="extra"
        leadingActions={[{ id: 'a', label: 'Alpha', icon: { src: 'a.svg' } }]}
        trailingActions={[]}
      />,
    )
    expect(button('Alpha').disabled).toBe(false)
    expect(screen.queryByRole('button', { name: 'Print' })).toBeNull()
    expect(screen.getByRole('group').className).toBe('toolbar extra')
  })
})
