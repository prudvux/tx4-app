import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LiveValue, LiveValueRow } from '.'

describe('LiveValue', () => {
  it('has one accessible name of label, value and spoken unit', () => {
    render(
      <LiveValue label="Force" value="663,829" unit="N" unitLabel="newtons" />,
    )
    expect(
      screen.getByRole('group', { name: 'Force, 663,829 newtons' }),
    ).toBeTruthy()
  })

  it('falls back to the unit text and always shows it', () => {
    render(<LiveValue label="Crosshead" value="756.112" unit="MM" />)
    expect(
      screen.getByRole('group', { name: 'Crosshead, 756.112 MM' }),
    ).toBeTruthy()
    expect(screen.getByText('MM')).toBeTruthy()
  })

  it('applies the status look', () => {
    const { rerender, container } = render(
      <LiveValue label="A" value="1" unit="N" />,
    )
    const card = container.firstElementChild!
    expect(card.className).toContain('live-value--default')
    rerender(<LiveValue label="A" value="1" unit="N" status="warning" />)
    expect(card.className).toContain('live-value--warning')
    rerender(<LiveValue label="A" value="1" unit="N" status="danger" />)
    expect(card.className).toContain('live-value--danger')
  })

  it('writes the alert state in a polite live region, not for default', () => {
    const { rerender } = render(<LiveValue label="A" value="1" unit="N" />)
    expect(screen.getByRole('status').textContent).toBe('')
    rerender(<LiveValue label="A" value="1" unit="N" status="danger" />)
    expect(screen.getByRole('status').textContent).toBe('Danger')
  })

  it('does not put the value in a live region', () => {
    render(<LiveValue label="A" value="1" unit="N" />)
    expect(screen.getAllByRole('status')).toHaveLength(1)
    expect(screen.getByRole('status').textContent).not.toContain('1')
  })

  it('passes props through', () => {
    render(
      <LiveValue label="A" value="1" unit="N" data-testid="x" className="y" />,
    )
    expect(screen.getByTestId('x').className).toContain('y')
  })
})

describe('LiveValueRow', () => {
  it('is a named group of cards', () => {
    render(
      <LiveValueRow>
        <LiveValue label="A" value="1" unit="N" />
        <LiveValue label="B" value="2" unit="MM" />
      </LiveValueRow>,
    )
    const row = screen.getByRole('group', { name: 'Live measurements' })
    expect(row.querySelectorAll('.live-value')).toHaveLength(2)
  })
})
