import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test } from 'vitest'
import { Stepper } from '@/components/Stepper'

const steps = [
  { label: 'Account', description: 'Your details' },
  { label: 'Verify' },
  { label: 'Done' },
]
const items = () => screen.getAllByRole('listitem')
const icon = (item: HTMLElement) => item.querySelector('.stepper__icon')!

describe('Stepper', () => {
  test('is a horizontal, medium, numbered list named Progress', () => {
    render(<Stepper steps={steps} current={1} />)
    expect(screen.getByRole('list', { name: 'Progress' })).toHaveClass(
      'stepper--horizontal',
      'stepper--md',
    )
    expect(items()).toHaveLength(3)
    expect(icon(items()[1]!)).toHaveTextContent('2')
    expect(screen.getByText('Your details')).toBeInTheDocument()
  })

  test('derives each status from the current step', () => {
    render(<Stepper steps={steps} current={1} />)
    const [done, now, next] = items() as [HTMLElement, HTMLElement, HTMLElement]
    expect(done).toHaveClass('stepper__step--complete')
    expect(done).toHaveTextContent('completed')
    expect(icon(done).querySelector('.stepper__tick')).not.toBeNull()
    expect(now).toHaveAttribute('aria-current', 'step')
    expect(next).toHaveClass('stepper__step--incomplete')
    expect(next).not.toHaveAttribute('aria-current')
  })

  test('completes every step when current is past the end', () => {
    render(<Stepper steps={steps} current={3} completedLabel="done" />)
    for (const item of items()) {
      expect(item).toHaveClass('stepper__step--complete')
      expect(item).toHaveTextContent('done')
    }
  })

  test('applies orientation, size and the dot type', () => {
    const ref = createRef<HTMLOListElement>()
    render(
      <Stepper
        ref={ref}
        steps={steps}
        current={0}
        orientation="vertical"
        size="sm"
        type="check"
        aria-label="Setup"
      />,
    )
    expect(ref.current).toBe(screen.getByRole('list', { name: 'Setup' }))
    expect(ref.current).toHaveClass('stepper--vertical', 'stepper--sm')
    expect(icon(items()[1]!).querySelector('.stepper__dot')).not.toBeNull()
  })
})
