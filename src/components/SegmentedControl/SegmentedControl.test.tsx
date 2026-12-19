import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { SegmentedControl } from './SegmentedControl'

it('marks the chosen segment and reports a press on another', () => {
  const onValueChange = vi.fn()
  render(
    <SegmentedControl
      aria-label="View"
      value="grid"
      onValueChange={onValueChange}
      segments={[
        { value: 'grid', label: 'Grid' },
        { value: 'list', label: 'List' },
      ]}
    />,
  )
  const list = screen.getByRole('button', { name: 'List' })
  expect(screen.getByRole('button', { name: 'Grid' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  expect(list).toHaveAttribute('aria-pressed', 'false')
  fireEvent.click(list)
  expect(onValueChange).toHaveBeenCalledWith('list')
})
