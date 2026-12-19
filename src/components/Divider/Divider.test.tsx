import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Divider } from './Divider'

const root = (container: HTMLElement) => container.firstElementChild!

describe('Divider', () => {
  it('is a solid horizontal separator by default', () => {
    const { container } = render(<Divider />)
    expect(screen.getByRole('separator')).toHaveAttribute(
      'aria-orientation',
      'horizontal',
    )
    expect(root(container)).toHaveClass('divider--horizontal', 'divider--solid')
    expect(container.querySelectorAll('.divider__line')).toHaveLength(1)
  })

  it('applies the vertical orientation and dotted style', () => {
    const { container } = render(
      <Divider orientation="vertical" lineStyle="dotted" />,
    )
    expect(screen.getByRole('separator')).toHaveAttribute(
      'aria-orientation',
      'vertical',
    )
    expect(root(container)).toHaveClass('divider--vertical', 'divider--dotted')
  })

  it('centres content between two lines and keeps it readable', () => {
    const { container } = render(<Divider>Or</Divider>)
    expect(screen.queryByRole('separator')).toBeNull()
    expect(screen.getByText('Or')).toBeInTheDocument()
    expect(root(container)).toHaveClass('divider--center')
    expect(container.querySelectorAll('.divider__line')).toHaveLength(2)
  })

  it.each([
    ['left', 'start'],
    ['right', 'end'],
  ] as const)('puts content on the %s', (contentPosition, side) => {
    const { container } = render(
      <Divider contentPosition={contentPosition}>Text</Divider>,
    )
    expect(root(container)).toHaveClass(`divider--${side}`)
  })

  it('hides the icon from assistive technology', () => {
    render(<Divider icon={<svg data-testid="icon" />} />)
    expect(screen.getByTestId('icon').parentElement).toHaveAttribute(
      'aria-hidden',
      'true',
    )
  })

  it('lets an action in the content be used', () => {
    const onClick = vi.fn()
    render(
      <Divider>
        <button type="button" onClick={onClick}>
          More
        </button>
      </Divider>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'More' }))
    expect(onClick).toHaveBeenCalled()
  })

  it('passes ref, class and props through', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Divider ref={ref} className="extra" data-id="a" />)
    expect(ref.current).toHaveClass('divider', 'extra')
    expect(ref.current).toHaveAttribute('data-id', 'a')
  })
})
