import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import { Message } from '@/components/Message'

describe('Message', () => {
  test.each([
    ['info', 'Information'],
    ['alert', 'Warning'],
    ['error', 'Error'],
    ['success', 'Success'],
  ] as const)('%s has its class and a named icon', (severity, name) => {
    const { container } = render(<Message severity={severity} title="T" />)
    expect(container.firstElementChild).toHaveClass(`message--${severity}`)
    expect(screen.getByRole('img', { name })).toBeInTheDocument()
  })

  test('shows the title and description', () => {
    render(
      <Message title="Calibration expires in 21 days">
        Valid for this test.
      </Message>,
    )
    expect(screen.getByText('Calibration expires in 21 days')).toHaveAttribute(
      'title',
      'Calibration expires in 21 days',
    )
    expect(screen.getByText('Valid for this test.')).toBeInTheDocument()
  })

  test('is plain content unless live', () => {
    const { container } = render(<Message severity="error" title="T" />)
    expect(container.firstElementChild).not.toHaveAttribute('role')
  })

  test.each([
    ['info', 'status'],
    ['success', 'status'],
    ['alert', 'alert'],
    ['error', 'alert'],
  ] as const)('a live %s message is announced as %s', (severity, role) => {
    render(<Message severity={severity} title="T" live />)
    expect(screen.getByRole(role)).toBeInTheDocument()
  })

  test('the close button appears with onClose and calls it', () => {
    const onClose = vi.fn()
    const { rerender } = render(<Message title="T" />)
    expect(screen.queryByRole('button')).toBeNull()
    rerender(<Message title="T" onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  test('the icon can be replaced or removed', () => {
    const { container, rerender } = render(
      <Message title="T" icon={<span data-testid="mine" />} />,
    )
    expect(screen.getByTestId('mine')).toBeInTheDocument()
    rerender(<Message title="T" icon={null} />)
    expect(container.querySelector('.message__icon')).toBeNull()
  })

  test('passes extra props and className through', () => {
    render(<Message className="mine" data-testid="x" />)
    expect(screen.getByTestId('x')).toHaveClass('message', 'mine')
  })
})
