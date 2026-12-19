import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { Link } from '@/components/Link'

const link = () => screen.getByRole('link')

describe('Link', () => {
  test('is a medium link to its destination', () => {
    render(<Link href="/report">Report</Link>)
    expect(link()).toHaveAccessibleName('Report')
    expect(link()).toHaveAttribute('href', '/report')
    expect(link()).toHaveClass('link--medium')
  })

  test.each(['small', 'medium', 'large'] as const)(
    'applies the %s size',
    (size) => {
      render(
        <Link href="/" size={size}>
          Report
        </Link>,
      )
      expect(link()).toHaveClass(`link--${size}`)
    },
  )

  test('passes clicks and the ref through', () => {
    const onClick = vi.fn((event) => event.preventDefault())
    const ref = createRef<HTMLAnchorElement>()
    render(
      <Link ref={ref} href="/" onClick={onClick}>
        Report
      </Link>,
    )
    fireEvent.click(link())
    expect(onClick).toHaveBeenCalledOnce()
    expect(ref.current).toBe(link())
  })

  test('cannot be followed, clicked or focused when disabled', () => {
    const onClick = vi.fn()
    render(
      <Link href="/report" disabled onClick={onClick}>
        Report
      </Link>,
    )
    fireEvent.click(link())
    link().focus()
    expect(link()).not.toHaveAttribute('href')
    expect(link()).toHaveAttribute('aria-disabled', 'true')
    expect(link()).not.toHaveFocus()
    expect(onClick).not.toHaveBeenCalled()
  })

  test('announces external links and downloads', () => {
    const { rerender } = render(
      <Link href="https://example.com" external>
        Manual
      </Link>,
    )
    expect(link()).toHaveAccessibleName('Manual (external link)')
    rerender(
      <Link href="/a.pdf" download="">
        Manual
      </Link>,
    )
    expect(link()).toHaveAccessibleName('Manual (download)')
    expect(link().querySelector('svg')).toBeInTheDocument()
  })

  test('keeps the full text available when truncated', () => {
    render(
      <Link href="/" truncate>
        A very long record name
      </Link>,
    )
    expect(link()).toHaveAttribute('title', 'A very long record name')
  })

  test('shows visited colour only when asked', () => {
    render(
      <Link href="/" showVisited>
        Report
      </Link>,
    )
    expect(link()).toHaveClass('link--visited')
  })
})
