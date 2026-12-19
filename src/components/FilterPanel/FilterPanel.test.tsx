import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { FilterPanel } from '.'

describe('FilterPanel', () => {
  it('is a region named by its title and shows description and fields', () => {
    render(
      <FilterPanel title="Filters" description="Narrow the table">
        <input aria-label="Name" />
      </FilterPanel>,
    )
    expect(screen.getByRole('region', { name: 'Filters' })).toBeTruthy()
    expect(screen.getByText('Narrow the table')).toBeTruthy()
    expect(screen.getByLabelText('Name')).toBeTruthy()
  })

  it('shows back and close only when handlers are given', () => {
    const { rerender } = render(<FilterPanel />)
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull()
    const onBack = vi.fn()
    const onClose = vi.fn()
    rerender(<FilterPanel onBack={onBack} onClose={onClose} />)
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onBack).toHaveBeenCalledTimes(1)
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('calls clear, apply and the extra action', () => {
    const onClear = vi.fn()
    const onApply = vi.fn()
    const onSave = vi.fn()
    render(
      <FilterPanel
        onClear={onClear}
        onApply={onApply}
        extraAction={{ label: 'Save filter', onClick: onSave }}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Clear all' }))
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }))
    fireEvent.click(screen.getByRole('button', { name: 'Save filter' }))
    expect(onClear).toHaveBeenCalled()
    expect(onApply).toHaveBeenCalled()
    expect(onSave).toHaveBeenCalled()
  })

  it('omits the extra action by default and accepts custom labels', () => {
    render(<FilterPanel clearLabel="Reset" applyLabel="Search" />)
    expect(screen.getByRole('button', { name: 'Reset' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Search' })).toBeTruthy()
    expect(screen.getAllByRole('button')).toHaveLength(2)
  })
})
