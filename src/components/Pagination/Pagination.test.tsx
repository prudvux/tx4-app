import { act, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { PageReport, Pagination } from '@/components/Pagination'
import { pageItems } from './pageItems'

const button = (name: string) => screen.getByRole('button', { name })

describe('pageItems', () => {
  test.each([
    [1, 1, [1]],
    [2, 5, [1, 2, 3, 4, 5]],
    [1, 9, [1, 2, 'gap-end', 8, 9]],
    [10, 20, [1, 2, 'gap-start', 9, 10, 11, 'gap-end', 19, 20]],
    [5, 20, [1, 2, 3, 4, 5, 6, 'gap-end', 19, 20]],
    [20, 20, [1, 2, 'gap-start', 19, 20]],
  ])('page %i of %i', (page, count, expected) => {
    expect(pageItems(page, count)).toEqual(expected)
  })
})

describe('Pagination', () => {
  test('is a named navigation that marks the current page', () => {
    render(<Pagination page={2} pageCount={9} onPageChange={() => {}} />)
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeVisible()
    expect(button('Page 2')).toHaveAttribute('aria-current', 'page')
    expect(screen.queryByRole('combobox')).toBeNull()
  })

  test('moves with the page and arrow buttons', () => {
    const onPageChange = vi.fn()
    render(<Pagination page={3} pageCount={9} onPageChange={onPageChange} />)
    for (const name of ['First page', 'Previous page', 'Page 4', 'Page 3']) {
      fireEvent.click(button(name))
    }
    fireEvent.click(button('Next page'))
    fireEvent.click(button('Last page'))
    expect(onPageChange.mock.calls.flat()).toEqual([1, 2, 4, 4, 9])
  })

  test('disables arrows at the ends and everything when disabled', () => {
    const { rerender } = render(
      <Pagination page={1} pageCount={3} onPageChange={() => {}} />,
    )
    expect(button('First page')).toBeDisabled()
    expect(button('Previous page')).toBeDisabled()
    expect(button('Next page')).toBeEnabled()
    rerender(
      <Pagination page={1} pageCount={3} onPageChange={() => {}} disabled />,
    )
    for (const each of screen.getAllByRole('button')) {
      expect(each).toBeDisabled()
    }
  })

  test('moves focus to the current page when an arrow disables itself', async () => {
    function Controlled() {
      const [page, setPage] = useState(2)
      return <Pagination page={page} pageCount={3} onPageChange={setPage} />
    }
    render(<Controlled />)
    button('Next page').focus()
    await act(async () => fireEvent.click(button('Next page')))
    expect(button('Page 3')).toHaveFocus()
  })

  test('changes the page size', () => {
    const onPageSizeChange = vi.fn()
    render(
      <Pagination
        page={1}
        pageCount={3}
        onPageChange={() => {}}
        pageSize={10}
        pageSizeOptions={[10, 25]}
        onPageSizeChange={onPageSizeChange}
      />,
    )
    fireEvent.click(screen.getByRole('combobox', { name: 'Rows per page' }))
    fireEvent.click(screen.getByRole('option', { name: '25' }))
    expect(onPageSizeChange).toHaveBeenCalledWith(25)
  })
})

describe('PageReport', () => {
  test.each([
    [1, 200, 'Showing 1-10 of 200 results'],
    [3, 25, 'Showing 21-25 of 25 results'],
    [9, 25, 'Showing 21-25 of 25 results'],
    [1, 0, 'No results'],
  ])('page %i of %i items', (page, total, text) => {
    render(<PageReport page={page} pageSize={10} totalItems={total} />)
    expect(screen.getByRole('status')).toHaveTextContent(text)
  })

  test('takes other wording', () => {
    render(
      <PageReport
        page={1}
        pageSize={10}
        totalItems={30}
        format={({ total }) => `${total} rows`}
      />,
    )
    expect(screen.getByRole('status')).toHaveTextContent('30 rows')
  })
})
