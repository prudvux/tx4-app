import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { StepScroller, type ScrollerStep } from '@/components/StepScroller'

const steps: ScrollerStep[] = [
  { id: 'a', title: 'Essential Parameters', content: <input aria-label="A" /> },
  { id: 'b', title: 'Link Test Method', content: <input aria-label="B" /> },
  { id: 'c', title: 'Review & Save', content: <input aria-label="C" /> },
]

const flow = (more: Partial<Parameters<typeof StepScroller>[0]> = {}) => (
  <StepScroller aria-label="New method" steps={steps} {...more} />
)

const button = (name: string) => screen.getByRole('button', { name })
const card = (name: RegExp) => screen.getByRole('group', { name })
const slides = (c: HTMLElement) =>
  [...c.querySelectorAll('.step-scroller__slide')].map(
    (s) => s.className.split('--')[1],
  )

describe('StepScroller', () => {
  it('starts on the first step, with Next and no Previous', () => {
    const { container } = render(flow())
    expect(card(/Step 1 of 3: Essential/)).toBeInTheDocument()
    expect(button('Next')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Previous' })).toBeNull()
    expect(slides(container)).toEqual(['current', 'next', 'after'])
  })

  it('only the current step can be reached', () => {
    const { container } = render(flow())
    const all = container.querySelectorAll('.step-scroller__step')
    expect(all[0]).not.toHaveAttribute('inert')
    expect(all[1]).toHaveAttribute('inert')
    expect(all[1]).toHaveAttribute('aria-hidden', 'true')
  })

  it('moves forward and back, and focuses the new step', () => {
    const onStepChange = vi.fn()
    render(flow({ onStepChange }))
    button('Next').focus()
    fireEvent.click(button('Next'))
    expect(card(/Step 2 of 3/)).toHaveFocus()
    expect(onStepChange).toHaveBeenLastCalledWith(1)
    fireEvent.click(button('Previous'))
    expect(card(/Step 1 of 3/)).toHaveFocus()
  })

  it('ends with Save, which calls onFinish', () => {
    const onFinish = vi.fn()
    render(flow({ defaultStep: 2, onFinish }))
    fireEvent.click(button('Save'))
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(button('Previous')).toBeInTheDocument()
  })

  it('keeps what was typed when moving away and back', () => {
    render(flow())
    fireEvent.change(screen.getByRole('textbox', { name: 'A' }), {
      target: { value: '500' },
    })
    fireEvent.click(button('Next'))
    fireEvent.click(button('Previous'))
    expect(screen.getByRole('textbox', { name: 'A' })).toHaveValue('500')
  })

  it('holds the step while nextDisabled, also for the shortcuts', () => {
    const held = [{ ...steps[0], nextDisabled: true }, steps[1]]
    const { container } = render(<StepScroller aria-label="x" steps={held} />)
    expect(button('Next')).toBeDisabled()
    fireEvent.click(container.querySelector('.step-scroller__peek')!)
    expect(card(/Step 1 of 2/)).toBeInTheDocument()
  })

  it('a click on a faded card moves to it', () => {
    const { container } = render(flow())
    fireEvent.click(container.querySelector('.step-scroller__peek')!)
    expect(card(/Step 2 of 3/)).toBeInTheDocument()
  })

  it('a swipe outside the current card moves one step', () => {
    const { container } = render(flow())
    const stage = container.querySelector('.step-scroller__stage')!
    fireEvent(
      stage,
      new MouseEvent('pointerdown', { bubbles: true, clientY: 300 }),
    )
    fireEvent(
      stage,
      new MouseEvent('pointerup', { bubbles: true, clientY: 200 }),
    )
    expect(card(/Step 2 of 3/)).toBeInTheDocument()
  })

  it('a controlled scroller stays where it is told', () => {
    const onStepChange = vi.fn()
    const { rerender } = render(flow({ activeStep: 0, onStepChange }))
    fireEvent.click(button('Next'))
    expect(onStepChange).toHaveBeenCalledWith(1)
    expect(card(/Step 1 of 3/)).toBeInTheDocument()
    rerender(flow({ activeStep: 2, onStepChange }))
    expect(card(/Step 3 of 3/)).toBeInTheDocument()
  })

  it('shows one dot per step with the current one marked', () => {
    const { container } = render(flow({ defaultStep: 1 }))
    const dots = [...container.querySelectorAll('.step-scroller__dot')]
    expect(dots).toHaveLength(3)
    expect(dots[1]).toHaveClass('step-scroller__dot--active')
  })

  it('is a named group and takes labels and a class', () => {
    render(flow({ className: 'mine', nextLabel: 'Continue' }))
    expect(screen.getByRole('group', { name: 'New method' })).toHaveClass(
      'mine',
    )
    expect(button('Continue')).toBeInTheDocument()
  })
})
