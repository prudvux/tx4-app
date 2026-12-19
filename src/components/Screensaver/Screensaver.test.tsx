import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { Screensaver, phaseFor } from '@/components/Screensaver'

describe('phaseFor', () => {
  test.each([
    [0, 'elastic'],
    [25, 'elastic'],
    [26, 'yielding'],
    [60, 'yielding'],
    [61, 'breaking'],
    [90, 'breaking'],
    [91, 'fractured'],
    [100, 'fractured'],
  ])('%s is %s', (value, phase) => {
    expect(phaseFor(value)).toBe(phase)
  })
})

describe('Screensaver', () => {
  test('shows the material, the phase and the percentage', () => {
    render(
      <Screensaver
        material="STRUCTURAL STEEL A36"
        value={61}
        animate={false}
      />,
    )
    expect(screen.getByText('STRUCTURAL STEEL A36')).toBeTruthy()
    expect(screen.getByText('BREAKING')).toBeTruthy()
    expect(screen.getByText('61%')).toBeTruthy()
  })

  test.each([
    ['elastic', 0, 'ELASTIC'],
    ['yielding', 26, 'YIELDING'],
    ['breaking', 61, 'BREAKING'],
    ['fractured', 91, 'FRACTURED'],
  ] as const)('%s card and label', (phase, value, label) => {
    render(<Screensaver material="Steel" value={value} animate={false} />)
    expect(screen.getByRole('dialog').className).toContain(
      `screensaver__card--${phase}`,
    )
    expect(screen.getByText(label)).toBeTruthy()
  })

  test('phase overrides the value, and phaseLabel the text', () => {
    render(
      <Screensaver
        material="Steel"
        value={5}
        phase="fractured"
        phaseLabel="Gebrochen"
        animate={false}
      />,
    )
    expect(screen.getByRole('dialog').className).toContain('--fractured')
    expect(screen.getByText('Gebrochen')).toBeTruthy()
  })

  test('light text on elastic and fractured, dark on the others', () => {
    const { rerender } = render(
      <Screensaver material="S" value={0} animate={false} />,
    )
    expect(screen.getByRole('meter').className).toContain('count--light')
    rerender(<Screensaver material="S" value={40} animate={false} />)
    expect(screen.getByRole('meter').className).toContain('count--dark')
    rerender(<Screensaver material="S" value={95} animate={false} />)
    expect(screen.getByRole('meter').className).toContain('count--light')
  })

  test('is a modal dialog named by the material, and takes focus', () => {
    render(<Screensaver material="Steel A36" />)
    const dialog = screen.getByRole('dialog', { name: 'Steel A36' })
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(document.activeElement).toBe(dialog)
  })

  test('the phase is a live region', () => {
    render(<Screensaver material="S" value={30} animate={false} />)
    expect(screen.getByText('YIELDING').getAttribute('aria-live')).toBe(
      'polite',
    )
  })

  test('dismisses on click', () => {
    const onDismiss = vi.fn()
    render(<Screensaver material="S" onDismiss={onDismiss} />)
    fireEvent.click(screen.getByRole('dialog'))
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })

  test.each(['Escape', 'Enter', ' '])('dismisses on %j', (key) => {
    const onDismiss = vi.fn()
    render(<Screensaver material="S" onDismiss={onDismiss} />)
    fireEvent.keyDown(screen.getByRole('dialog'), { key })
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })

  test('other keys do nothing', () => {
    const onDismiss = vi.fn()
    render(<Screensaver material="S" onDismiss={onDismiss} />)
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'a' })
    expect(onDismiss).not.toHaveBeenCalled()
  })

  test('passes className through', () => {
    const { container } = render(<Screensaver material="S" className="extra" />)
    expect(container.firstElementChild!.className).toContain('extra')
  })
})
