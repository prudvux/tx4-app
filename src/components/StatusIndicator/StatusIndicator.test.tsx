import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { StatusIndicator } from './StatusIndicator'

describe('StatusIndicator', () => {
  it.each([
    ['online', 'Online'],
    ['warning', 'Warning'],
    ['offline', 'Offline'],
  ] as const)('shows and names the %s status', (status, name) => {
    render(<StatusIndicator status={status} />)
    const image = screen.getByRole('img', { name })
    expect(image).toHaveClass(`status-indicator--${status}`)
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('takes its own label', () => {
    render(<StatusIndicator status="offline" label="Server offline" />)
    expect(
      screen.getByRole('img', { name: 'Server offline' }),
    ).toBeInTheDocument()
  })

  it('is a button when it can be clicked', () => {
    const onClick = vi.fn()
    render(<StatusIndicator status="warning" onClick={onClick} />)
    fireEvent.click(screen.getByRole('button', { name: 'Warning' }))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('cannot be clicked while disabled', () => {
    const onClick = vi.fn()
    render(<StatusIndicator status="online" onClick={onClick} disabled />)
    fireEvent.click(screen.getByRole('button'))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('passes ref, class and props through', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <StatusIndicator
        status="online"
        ref={ref}
        className="extra"
        data-id="a"
      />,
    )
    expect(ref.current).toHaveClass('status-indicator', 'extra')
    expect(ref.current).toHaveAttribute('data-id', 'a')
  })
})
