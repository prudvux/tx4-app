import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import {
  DataTable,
  DataTableDot,
  type DataTableColumn,
  type DataTableProps,
} from '.'

type Row = {
  id: string
  name: string
  force: string
  kids?: Row[]
  off?: boolean
}
const rows: Row[] = [
  {
    id: 'a',
    name: 'Series A',
    force: '425',
    kids: [{ id: 'a1', name: 'Probe A1', force: '1' }],
  },
  { id: 'b', name: 'Probe B', force: '558' },
  { id: 'c', name: 'Probe C', force: '559', off: true },
]
const columns: DataTableColumn<Row>[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'force', header: 'Force', align: 'right' },
]

function setup(props: Partial<DataTableProps<Row>> = {}) {
  return render(
    <DataTable
      aria-label="Specimens"
      columns={columns}
      rows={rows}
      getRowKey={(row) => row.id}
      getRowLabel={(row) => row.name}
      {...props}
    />,
  )
}

const rowOf = (text: string) => screen.getByText(text).closest('tr')!

describe('DataTable: keyboard on rows (docs)', () => {
  it('puts one row in the tab order', () => {
    setup()
    const tabbable = screen
      .getAllByRole('row')
      .filter((row) => row.tabIndex === 0)
    expect(tabbable).toHaveLength(1)
    expect(tabbable[0]).toBe(rowOf('Series A'))
  })

  it('moves row focus with the arrows, Home and End', () => {
    setup()
    const first = rowOf('Series A')
    first.focus()
    fireEvent.keyDown(first, { key: 'ArrowDown' })
    expect(document.activeElement).toBe(rowOf('Probe B'))
    expect(rowOf('Probe B').tabIndex).toBe(0)
    fireEvent.keyDown(rowOf('Probe B'), { key: 'End' })
    expect(document.activeElement).toBe(rowOf('Probe C'))
    fireEvent.keyDown(rowOf('Probe C'), { key: 'ArrowUp' })
    expect(document.activeElement).toBe(rowOf('Probe B'))
    fireEvent.keyDown(rowOf('Probe B'), { key: 'Home' })
    expect(document.activeElement).toBe(rowOf('Series A'))
  })

  it('opens a row with Enter', () => {
    const onActivate = vi.fn()
    setup({ onRowActivate: onActivate })
    fireEvent.keyDown(rowOf('Probe B'), { key: 'Enter' })
    expect(onActivate).toHaveBeenCalledWith(rows[1])
  })

  it('selects a row with Space, but not an inactive one', () => {
    const onChange = vi.fn()
    setup({
      selectedKeys: [],
      onSelectedKeysChange: onChange,
      isRowInactive: (r) => Boolean(r.off),
    })
    fireEvent.keyDown(rowOf('Probe B'), { key: ' ' })
    expect(onChange).toHaveBeenLastCalledWith(['b'])
    onChange.mockClear()
    fireEvent.keyDown(rowOf('Probe C'), { key: ' ' })
    expect(onChange).not.toHaveBeenCalled()
  })

  it('selects all with Ctrl+A', () => {
    const onChange = vi.fn()
    setup({
      selectedKeys: [],
      onSelectedKeysChange: onChange,
      isRowInactive: (r) => Boolean(r.off),
    })
    fireEvent.keyDown(rowOf('Probe B'), { key: 'a', ctrlKey: true })
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b'])
  })

  it('reports Page Up and Page Down', () => {
    const onPage = vi.fn()
    setup({ onPageKey: onPage })
    fireEvent.keyDown(rowOf('Probe B'), { key: 'PageDown' })
    fireEvent.keyDown(rowOf('Probe B'), { key: 'PageUp' })
    expect(onPage.mock.calls).toEqual([['next'], ['previous']])
  })

  it('opens and closes tree rows with Right and Left', () => {
    setup({ getChildRows: (row) => row.kids })
    fireEvent.keyDown(rowOf('Series A'), { key: 'ArrowRight' })
    expect(screen.getByText('Probe A1')).toBeTruthy()
    fireEvent.keyDown(rowOf('Series A'), { key: 'ArrowLeft' })
    expect(screen.queryByText('Probe A1')).toBeNull()
  })

  it('leaves keys alone when they come from a control inside the row', () => {
    const onActivate = vi.fn()
    setup({ onRowActivate: onActivate, getChildRows: (row) => row.kids })
    fireEvent.keyDown(screen.getByRole('button', { name: 'Expand Series A' }), {
      key: 'Enter',
    })
    expect(onActivate).not.toHaveBeenCalled()
  })
})

describe('DataTable: selection across pages (docs)', () => {
  it('select-all only changes the rows in view', () => {
    const onChange = vi.fn()
    setup({ selectedKeys: ['other-page'], onSelectedKeysChange: onChange })
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all rows' }))
    expect(onChange).toHaveBeenLastCalledWith(['other-page', 'a', 'b', 'c'])
  })

  it('clearing all keeps what was chosen on other pages', () => {
    const onChange = vi.fn()
    setup({
      selectedKeys: ['other-page', 'a', 'b', 'c'],
      onSelectedKeysChange: onChange,
    })
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all rows' }))
    expect(onChange).toHaveBeenLastCalledWith(['other-page'])
  })
})

describe('DataTable: columns (docs)', () => {
  it('right-aligns number columns, header and cells', () => {
    setup()
    expect(
      screen.getByRole('columnheader', { name: 'Force' }).className,
    ).toContain('data-table__cell--right')
    expect(screen.getByText('558').className).toContain(
      'data-table__cell--right',
    )
    expect(screen.getByText('Probe B').className).not.toContain('--right')
  })

  it('can drag the header itself to reorder, but not by clicking the sort button', () => {
    const onOrder = vi.fn()
    setup({ reorderable: true, onColumnOrderChange: onOrder })
    const header = screen.getByRole('button', {
      name: /^Reorder Name column/,
    })
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Name' }), {
      clientX: 5,
      pointerId: 1,
      button: 0,
    })
    fireEvent.pointerMove(header, { clientX: 900, pointerId: 1 })
    fireEvent.pointerUp(header, { pointerId: 1 })
    expect(onOrder).not.toHaveBeenCalled()
    fireEvent.pointerDown(header, { clientX: 5, pointerId: 1, button: 0 })
    fireEvent.pointerMove(header, { clientX: 900, pointerId: 1 })
    fireEvent.pointerUp(header, { pointerId: 1 })
    expect(onOrder).toHaveBeenLastCalledWith(['force', 'name'])
  })

  it('does not reorder on a plain click of the header', () => {
    const onOrder = vi.fn()
    setup({ reorderable: true, onColumnOrderChange: onOrder })
    const header = screen.getByRole('button', {
      name: /^Reorder Force column/,
    })
    fireEvent.pointerDown(header, { clientX: 5, pointerId: 1, button: 0 })
    fireEvent.pointerUp(header, { pointerId: 1 })
    expect(onOrder).not.toHaveBeenCalled()
  })

  it('shows the resize guide when pointing at the edge, not only when dragging', () => {
    const { container } = setup({
      columns: [{ ...columns[0], resizable: true }, columns[1]],
    })
    const edge = screen.getByRole('separator', { name: 'Resize Name' })
    expect(container.querySelector('.data-table__guide')).toBeNull()
    fireEvent.pointerEnter(edge)
    expect(container.querySelector('.data-table__guide')).toBeTruthy()
    fireEvent.pointerLeave(edge)
    expect(container.querySelector('.data-table__guide')).toBeNull()
  })

  it('shows the full text of cut text as a title when pointed at', () => {
    setup()
    const cell = screen.getByText('Probe B')
    Object.defineProperty(cell, 'scrollWidth', {
      value: 200,
      configurable: true,
    })
    Object.defineProperty(cell, 'clientWidth', {
      value: 100,
      configurable: true,
    })
    fireEvent.pointerEnter(cell, { pointerType: 'mouse' })
    expect(cell.title).toBe('Probe B')
    Object.defineProperty(cell, 'scrollWidth', {
      value: 50,
      configurable: true,
    })
    fireEvent.pointerEnter(cell, { pointerType: 'mouse' })
    expect(cell.hasAttribute('title')).toBe(false)
  })
})

describe('DataTable: sticky header and first column (docs)', () => {
  it('adds a shadow class once the rows have scrolled', () => {
    const { container } = setup({ maxHeight: 100 })
    const scroll = container.querySelector('.data-table__scroll')!
    expect(container.firstElementChild!.className).not.toContain(
      'data-table--scrolled',
    )
    Object.defineProperty(scroll, 'scrollTop', {
      value: 20,
      configurable: true,
    })
    fireEvent.scroll(scroll)
    expect(container.firstElementChild!.className).toContain(
      'data-table--scrolled',
    )
  })

  it('keeps the checkbox and first column in place when asked', () => {
    const { container } = setup({ stickyFirstColumn: true, selectedKeys: [] })
    expect(container.firstElementChild!.className).toContain(
      'data-table--sticky-first',
    )
    const header = screen.getByRole('columnheader', { name: 'Name' })
    expect(header.className).toContain('data-table__cell--sticky')
    expect(header.style.left).toBe('51px')
    expect(screen.getByText('Probe B').className).toContain(
      'data-table__cell--sticky',
    )
  })

  it('scrolls back to the top when scrollResetKey changes', () => {
    const { container, rerender } = setup({ scrollResetKey: 1 })
    const scroll = container.querySelector('.data-table__scroll') as HTMLElement
    scroll.scrollTop = 40
    rerender(
      <DataTable
        aria-label="Specimens"
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        scrollResetKey={2}
      />,
    )
    expect(scroll.scrollTop).toBe(0)
  })
})

describe('DataTableDot', () => {
  it('says what the colour means to screen readers when given a label', () => {
    render(<DataTableDot colour="#f0abfc" label="Series 1" />)
    expect(screen.getByText('Series 1')).toBeTruthy()
  })
})
