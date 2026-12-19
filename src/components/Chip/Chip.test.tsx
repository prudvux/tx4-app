import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { Chip } from '@/components/Chip'

const remove = (name: string) => screen.getByRole('button', { name })

describe('Chip', () => {
  test('is a medium label with no button', () => {
    const { container } = render(<Chip>Action</Chip>)
    expect(container.firstChild).toHaveClass('chip--medium')
    expect(container).toHaveTextContent('Action')
    expect(screen.queryByRole('button')).toBeNull()
  })

  test('applies the small size and passes ref and class', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <Chip ref={ref} size="small" className="mine">
        Action
      </Chip>,
    )
    expect(ref.current).toHaveClass('chip', 'chip--small', 'mine')
  })

  test('shows the image in place of the icon', () => {
    const { container, rerender } = render(<Chip icon={<svg />}>A</Chip>)
    expect(container.querySelector('.chip__icon')).not.toBeNull()
    rerender(
      <Chip icon={<svg />} image="a.png">
        A
      </Chip>,
    )
    expect(container.querySelector('.chip__icon')).toBeNull()
    expect(container.querySelector('img')).toHaveAttribute('alt', '')
  })

  test('removes by click, Delete and Backspace', () => {
    const onRemove = vi.fn()
    render(<Chip onRemove={onRemove}>Steel</Chip>)
    fireEvent.click(remove('Remove Steel'))
    fireEvent.keyDown(remove('Remove Steel'), { key: 'Delete' })
    fireEvent.keyDown(remove('Remove Steel'), { key: 'Backspace' })
    fireEvent.keyDown(remove('Remove Steel'), { key: 'a' })
    expect(onRemove).toHaveBeenCalledTimes(3)
  })

  test('names the button for labels that are not text', () => {
    const { rerender } = render(
      <Chip onRemove={() => {}}>
        <b>Steel</b>
      </Chip>,
    )
    expect(remove('Remove')).toBeVisible()
    rerender(
      <Chip onRemove={() => {}} removeLabel="Remove filter">
        <b>Steel</b>
      </Chip>,
    )
    expect(remove('Remove filter')).toBeVisible()
  })
})
