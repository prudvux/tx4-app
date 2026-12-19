import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { TableFooter } from '@/components/TableFooter'

describe('TableFooter', () => {
  test('reports the range and pages through the total', () => {
    const onPageChange = vi.fn()
    render(
      <TableFooter
        page={1}
        pageSize={10}
        totalItems={200}
        onPageChange={onPageChange}
      />,
    )
    expect(screen.getByRole('status')).toHaveTextContent(
      'Showing 1-10 of 200 results',
    )
    fireEvent.click(screen.getByRole('button', { name: 'Last page' }))
    expect(onPageChange).toHaveBeenCalledWith(20)
    expect(screen.queryByRole('combobox')).toBeNull()
  })

  test('shows one page and no results when empty', () => {
    render(
      <TableFooter
        page={1}
        pageSize={10}
        totalItems={0}
        onPageChange={() => {}}
      />,
    )
    expect(screen.getByRole('status')).toHaveTextContent('No results')
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled()
  })

  test('offers page sizes, and passes ref and class', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <TableFooter
        ref={ref}
        className="mine"
        page={1}
        pageSize={10}
        totalItems={50}
        pageSizeOptions={[10, 25]}
        onPageChange={() => {}}
      />,
    )
    expect(
      screen.getByRole('combobox', { name: 'Rows per page' }),
    ).toBeVisible()
    expect(ref.current).toHaveClass('table-footer', 'mine')
  })
})
