import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DataTable, type DataTableColumn } from '.'

type Row = { id: string; name: string; force: string }
const rows: Row[] = [
  { id: 'a', name: 'Probe 10.1.1', force: '425' },
  { id: 'b', name: 'Probe 9.1.1', force: '558' },
  { id: 'c', name: 'Probe 11.1.6', force: '425' },
]
const columns: DataTableColumn<Row>[] = [
  { key: 'name', header: 'Name', sortable: true, resizable: true, width: 200 },
  { key: 'force', header: 'Bruch kN', render: (row) => `${row.force} kN` },
]

function setup(props: Partial<Parameters<typeof DataTable<Row>>[0]> = {}) {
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

describe('DataTable', () => {
  it('renders headers and rows with the cell content', () => {
    setup()
    expect(
      screen.getAllByRole('columnheader').map((h) => h.textContent),
    ).toEqual(['Name', 'Bruch kN'])
    expect(screen.getAllByRole('row')).toHaveLength(4)
    expect(screen.getAllByText('425 kN', { selector: 'td' })).toHaveLength(2)
    expect(screen.getByText('Probe 9.1.1')).toBeTruthy()
  })

  it('has no checkbox column unless selectedKeys is given', () => {
    setup()
    expect(screen.queryByRole('checkbox')).toBeNull()
  })

  it('selects and clears single rows with named checkboxes', () => {
    const onChange = vi.fn()
    setup({ selectedKeys: ['a'], onSelectedKeysChange: onChange })
    expect(
      (
        screen.getByRole('checkbox', {
          name: 'Select Probe 10.1.1',
        }) as HTMLInputElement
      ).checked,
    ).toBe(true)
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Select Probe 9.1.1' }),
    )
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b'])
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Select Probe 10.1.1' }),
    )
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('selects all, clears all, and shows some as indeterminate', () => {
    const onChange = vi.fn()
    const { rerender } = setup({
      selectedKeys: ['a'],
      onSelectedKeysChange: onChange,
    })
    const all = screen.getByRole('checkbox', {
      name: 'Select all rows',
    }) as HTMLInputElement
    expect(all.indeterminate).toBe(true)
    fireEvent.click(all)
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b', 'c'])
    rerender(
      <DataTable
        aria-label="Specimens"
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        selectedKeys={['a', 'b', 'c']}
        onSelectedKeysChange={onChange}
      />,
    )
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all rows' }))
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('marks selected rows', () => {
    setup({ selectedKeys: ['b'] })
    const row = screen.getByText('Probe 9.1.1').closest('tr')!
    expect(row.className).toContain('data-table__row--selected')
  })

  it('cycles the sort none, ascending, descending, none and sets aria-sort', () => {
    const onSort = vi.fn()
    const { rerender } = setup({ onSortChange: onSort })
    const header = screen.getByRole('columnheader', { name: /^Name/ })
    expect(header.getAttribute('aria-sort')).toBe('none')
    fireEvent.click(within(header).getByRole('button'))
    expect(onSort).toHaveBeenLastCalledWith({
      key: 'name',
      direction: 'ascending',
    })
    rerender(
      <DataTable
        aria-label="Specimens"
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        sort={{ key: 'name', direction: 'ascending' }}
        onSortChange={onSort}
      />,
    )
    expect(
      screen
        .getByRole('columnheader', { name: /^Name/ })
        .getAttribute('aria-sort'),
    ).toBe('ascending')
    fireEvent.click(
      within(screen.getByRole('columnheader', { name: /^Name/ })).getByRole(
        'button',
      ),
    )
    expect(onSort).toHaveBeenLastCalledWith({
      key: 'name',
      direction: 'descending',
    })
  })

  it('does not make columns sortable unless asked', () => {
    setup()
    const header = screen.getByRole('columnheader', { name: 'Bruch kN' })
    expect(within(header).queryByRole('button')).toBeNull()
    expect(header.getAttribute('aria-sort')).toBeNull()
  })

  it('resizes a column with the keyboard and reports the widths', () => {
    const onWidths = vi.fn()
    setup({ onColumnWidthsChange: onWidths })
    const handle = screen.getByRole('separator', { name: 'Resize Name' })
    fireEvent.keyDown(handle, { key: 'ArrowRight' })
    expect(onWidths).toHaveBeenLastCalledWith({ name: 210 })
    fireEvent.keyDown(handle, { key: 'ArrowLeft', shiftKey: true })
    expect(onWidths).toHaveBeenLastCalledWith({ name: 160 })
  })

  it('does not shrink a column below its minimum', () => {
    const onWidths = vi.fn()
    setup({ onColumnWidthsChange: onWidths })
    const handle = screen.getByRole('separator', { name: 'Resize Name' })
    for (let i = 0; i < 10; i++)
      fireEvent.keyDown(handle, { key: 'ArrowLeft', shiftKey: true })
    expect(onWidths).toHaveBeenLastCalledWith({ name: 60 })
  })

  it('resizes by dragging and shows the guide only while dragging', () => {
    const onWidths = vi.fn()
    const { container } = setup({ onColumnWidthsChange: onWidths })
    const handle = screen.getByRole('separator', { name: 'Resize Name' })
    expect(container.querySelector('.data-table__guide')).toBeNull()
    fireEvent.pointerDown(handle, { clientX: 100, pointerId: 1 })
    expect(container.querySelector('.data-table__guide')).toBeTruthy()
    fireEvent.pointerMove(handle, { clientX: 130, pointerId: 1 })
    fireEvent.pointerUp(handle, { pointerId: 1 })
    expect(onWidths).toHaveBeenLastCalledWith({ name: 230 })
    expect(container.querySelector('.data-table__guide')).toBeNull()
  })

  it('shows the empty slot instead of rows, and the footer slot', () => {
    setup({ rows: [], empty: <p>Nothing here</p>, footer: <p>Footer</p> })
    expect(screen.getByText('Nothing here')).toBeTruthy()
    expect(screen.getByText('Footer')).toBeTruthy()
    expect(screen.getAllByRole('row')).toHaveLength(1)
  })

  it('names the table and passes className and other props through', () => {
    const { container } = setup({ className: 'mine', 'data-x': '1' } as never)
    const root = container.firstElementChild!
    expect(root.className).toContain('mine')
    expect(root.getAttribute('data-x')).toBe('1')
    expect(screen.getByRole('table', { name: 'Specimens' })).toBeTruthy()
  })
})
