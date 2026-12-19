import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { StepCard } from '@/components/StepCard'

describe('StepCard', () => {
  it('shows the title as a heading and the content', () => {
    render(<StepCard title="Review & Save">Fields</StepCard>)
    expect(
      screen.getByRole('heading', { level: 3, name: 'Review & Save' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Fields')).toBeInTheDocument()
  })

  it('has no footer without handlers', () => {
    const { container } = render(<StepCard title="T" />)
    expect(screen.queryByRole('button')).toBeNull()
    expect(container.querySelector('.card__footer')).toBeNull()
  })

  it('shows and calls each button', () => {
    const onPrevious = vi.fn()
    const onNext = vi.fn()
    render(
      <StepCard
        title="T"
        onPrevious={onPrevious}
        onNext={onNext}
        nextLabel="Save"
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    expect(onPrevious).toHaveBeenCalledTimes(1)
    expect(onNext).toHaveBeenCalledTimes(1)
  })

  it('can disable the main button', () => {
    render(<StepCard title="T" onNext={() => {}} nextDisabled />)
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled()
  })

  it('takes a class, extra props and a heading level', () => {
    render(
      <StepCard title="T" headingLevel={2} className="mine" data-testid="x" />,
    )
    expect(screen.getByTestId('x')).toHaveClass('card', 'step-card', 'mine')
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
  })
})
