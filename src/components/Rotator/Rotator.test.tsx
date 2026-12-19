import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Rotator } from '@/components/Rotator'

const items = ['One', 'Two', 'Three'].map((title) => ({
  id: title,
  title,
  image: 'x.png',
}))

const dot = (name: string) => screen.getByRole('button', { name })

describe('Rotator', () => {
  it('is named, and marks the current item', () => {
    render(<Rotator aria-label="Devices" items={items} defaultIndex={1} />)
    expect(screen.getByRole('group', { name: 'Devices' })).toBeInTheDocument()
    expect(dot('Two')).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('status')).toHaveTextContent('Two, 2 of 3')
    expect(screen.getAllByRole('article')).toHaveLength(1)
  })

  it('moves on a dot click and reports it', () => {
    const onIndexChange = vi.fn()
    render(
      <Rotator aria-label="D" items={items} onIndexChange={onIndexChange} />,
    )
    fireEvent.click(dot('Three'))
    expect(onIndexChange).toHaveBeenCalledWith(2)
    expect(dot('Three')).toHaveAttribute('aria-current', 'true')
  })

  it('moves when a faded card is clicked', () => {
    const { container } = render(<Rotator aria-label="D" items={items} />)
    fireEvent.click(container.querySelector('.rotator__peek')!)
    expect(dot('Two')).toHaveAttribute('aria-current', 'true')
  })

  it('moves with arrow keys from the dots, without wrapping', () => {
    const onIndexChange = vi.fn()
    render(
      <Rotator aria-label="D" items={items} onIndexChange={onIndexChange} />,
    )
    fireEvent.keyDown(dot('One'), { key: 'ArrowUp' })
    expect(onIndexChange).not.toHaveBeenCalled()
    fireEvent.keyDown(dot('One'), { key: 'ArrowDown' })
    expect(dot('Two')).toHaveFocus()
    fireEvent.keyDown(dot('Two'), { key: 'End' })
    expect(dot('Three')).toHaveFocus()
  })

  it('follows activeIndex when controlled', () => {
    const { rerender } = render(
      <Rotator aria-label="D" items={items} activeIndex={0} />,
    )
    fireEvent.click(dot('Two'))
    expect(dot('One')).toHaveAttribute('aria-current', 'true')
    rerender(<Rotator aria-label="D" items={items} activeIndex={2} />)
    expect(dot('Three')).toHaveAttribute('aria-current', 'true')
  })

  it('keeps the buttons of the current card usable', () => {
    const onLink = vi.fn()
    render(
      <Rotator
        aria-label="D"
        items={[
          {
            ...items[0],
            status: (
              <button type="button" onClick={onLink}>
                Link
              </button>
            ),
          },
        ]}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Link' }))
    expect(onLink).toHaveBeenCalled()
  })

  it('copes with no items', () => {
    render(<Rotator aria-label="D" items={[]} />)
    expect(screen.queryByRole('button')).toBeNull()
  })
})
