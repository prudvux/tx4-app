import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DataTable, type DataTableColumn, type DataTableProps } from '.'

type Row = {
  id: string
  name: string
  force: string
  kids?: Row[]
  archived?: boolean
}
const rows: Row[] = [
  {
    id: 'a',
    name: 'Series A',
    force: '425',
    kids: [
      { id: 'a1', name: 'Probe A1', force: '1' },
      { id: 'a2', name: 'Probe A2', force: '2' },
    ],
  },
  { id: 'b', name: 'Probe B', force: '558' },
]
const columns: DataTableColumn<Row>[] = [
  { key: 'name', header: 'Name', editable: true },
  { key: 'force', header: 'Force' },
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

const headerNames = () =>
  screen.getAllByRole('columnheader').map((h) => h.textContent)

describe('DataTable: reorder columns', () => {
  it('has no grips unless reorderable', () => {
    setup()
    expect(screen.queryByRole('button', { name: /^Reorder/ })).toBeNull()
  })

  it('moves a column with the arrow keys and tells screen readers', () => {
    const onOrder = vi.fn()
    setup({ reorderable: true, onColumnOrderChange: onOrder })
    fireEvent.keyDown(
      screen.getByRole('button', { name: 'Reorder Name column' }),
      {
        key: 'ArrowRight',
      },
    )
    expect(onOrder).toHaveBeenLastCalledWith(['force', 'name'])
    expect(headerNames()).toEqual(['Force', 'Name'])
    expect(screen.getByRole('status').textContent).toBe(
      'Name moved to position 2 of 2',
    )
  })

  it('does not move past the ends', () => {
    const onOrder = vi.fn()
    setup({ reorderable: true, onColumnOrderChange: onOrder })
    fireEvent.keyDown(
      screen.getByRole('button', { name: 'Reorder Name column' }),
      {
        key: 'ArrowLeft',
      },
    )
    expect(onOrder).not.toHaveBeenCalled()
  })

  it('moves a column by dragging its grip, with a drop line while dragging', () => {
    const onOrder = vi.fn()
    const { container } = setup({
      reorderable: true,
      onColumnOrderChange: onOrder,
    })
    const grip = screen.getByRole('button', { name: 'Reorder Name column' })
    fireEvent.pointerDown(grip, { clientX: 10, pointerId: 1 })
    fireEvent.pointerMove(grip, { clientX: 500, pointerId: 1 })
    expect(container.querySelector('.data-table__drop')).toBeTruthy()
    fireEvent.pointerUp(grip, { pointerId: 1 })
    expect(onOrder).toHaveBeenLastCalledWith(['force', 'name'])
    expect(container.querySelector('.data-table__drop')).toBeNull()
  })

  it('keeps a column in place when it opts out', () => {
    setup({
      reorderable: true,
      columns: [columns[0], { ...columns[1], reorderable: false }],
    })
    expect(
      screen.getByRole('button', { name: 'Reorder Name column' }),
    ).toBeTruthy()
    expect(
      screen.queryByRole('button', { name: 'Reorder Force column' }),
    ).toBeNull()
  })

  it('follows a controlled column order', () => {
    setup({ reorderable: true, columnOrder: ['force', 'name'] })
    expect(headerNames()).toEqual(['Force', 'Name'])
  })
})

describe('DataTable: tree rows', () => {
  const tree = { getChildRows: (row: Row) => row.kids }

  it('shows a toggle only on rows with children, collapsed at first', () => {
    setup(tree)
    const toggle = screen.getByRole('button', { name: 'Expand Series A' })
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByRole('button', { name: /Probe B/ })).toBeNull()
    expect(screen.queryByText('Probe A1')).toBeNull()
  })

  it('reveals and hides child rows', () => {
    const onExpanded = vi.fn()
    setup({ ...tree, onExpandedKeysChange: onExpanded })
    fireEvent.click(screen.getByRole('button', { name: 'Expand Series A' }))
    expect(screen.getByText('Probe A1')).toBeTruthy()
    expect(onExpanded).toHaveBeenLastCalledWith(['a'])
    const toggle = screen.getByRole('button', { name: 'Collapse Series A' })
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    fireEvent.click(toggle)
    expect(screen.queryByText('Probe A1')).toBeNull()
  })

  it('indents child rows and starts open with defaultExpandedKeys', () => {
    setup({ ...tree, defaultExpandedKeys: ['a'] })
    const child = screen.getByText('Probe A1').closest('td')!
    expect(child.style.getPropertyValue('--data-table-depth')).toBe('1')
    expect(child.className).toContain('data-table__cell--branch')
    const second = screen.getByText('Probe A2').closest('td')!
    expect(second.className).toContain('data-table__cell--last-child')
  })

  it('can be controlled', () => {
    setup({ ...tree, expandedKeys: ['a'] })
    expect(screen.getByText('Probe A1')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Collapse Series A' }))
    expect(screen.getByText('Probe A1')).toBeTruthy()
  })
})

describe('DataTable: detail rows', () => {
  it('shows detail under an expanded row', () => {
    setup({ renderExpandedRow: (row) => <p>Detail of {row.name}</p> })
    expect(screen.queryByText('Detail of Probe B')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Expand Probe B' }))
    expect(screen.getByText('Detail of Probe B')).toBeTruthy()
    expect(screen.getByText('Detail of Probe B').closest('td')!.colSpan).toBe(2)
  })

  it('leaves out the toggle for rows without detail', () => {
    setup({
      renderExpandedRow: () => <p>x</p>,
      hasExpandedRow: (row) => row.id === 'b',
    })
    expect(screen.queryByRole('button', { name: 'Expand Series A' })).toBeNull()
    expect(screen.getByRole('button', { name: 'Expand Probe B' })).toBeTruthy()
  })
})

describe('DataTable: edit in place', () => {
  const edit = (
    onCellEdit = vi.fn(),
    extra: Partial<DataTableProps<Row>> = {},
  ) => {
    setup({ onCellEdit, ...extra })
    return onCellEdit
  }

  it('makes only editable cells focusable', () => {
    edit()
    expect(screen.getByText('Series A').closest('td')!.tabIndex).toBe(0)
    expect(screen.getByText('425').closest('td')!.tabIndex).toBe(-1)
  })

  it('opens on double click, saves with Enter and reports the new value', () => {
    const onEdit = edit()
    fireEvent.doubleClick(screen.getByText('Probe B'))
    const input = screen.getByRole('textbox', {
      name: 'Edit Name',
    }) as HTMLInputElement
    expect(input.value).toBe('Probe B')
    fireEvent.change(input, { target: { value: 'Probe C' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onEdit).toHaveBeenCalledWith(rows[1], 'name', 'Probe C')
    expect(screen.queryByRole('textbox')).toBeNull()
  })

  it('opens from the keyboard with Enter or F2', () => {
    edit()
    const cell = screen.getByText('Probe B').closest('td')!
    fireEvent.keyDown(cell, { key: 'F2' })
    expect(screen.getByRole('textbox', { name: 'Edit Name' })).toBeTruthy()
  })

  it('cancels with Escape and gives focus back to the cell', () => {
    const onEdit = edit()
    fireEvent.doubleClick(screen.getByText('Probe B'))
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'Other' } })
    fireEvent.keyDown(input, { key: 'Escape' })
    expect(onEdit).not.toHaveBeenCalled()
    expect(screen.getByText('Probe B')).toBeTruthy()
    expect(document.activeElement).toBe(
      screen.getByText('Probe B').closest('td'),
    )
  })

  it('saves when the editor loses focus', () => {
    const onEdit = edit()
    fireEvent.doubleClick(screen.getByText('Probe B'))
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'Blur' } })
    fireEvent.blur(input)
    expect(onEdit).toHaveBeenCalledWith(rows[1], 'name', 'Blur')
  })

  it('does not report an unchanged value', () => {
    const onEdit = edit()
    fireEvent.doubleClick(screen.getByText('Probe B'))
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter' })
    expect(onEdit).not.toHaveBeenCalled()
  })

  it('keeps the editor open and shows the message when validation fails', () => {
    const onEdit = vi.fn()
    setup({
      onCellEdit: onEdit,
      columns: [
        {
          ...columns[0],
          validate: (value) => (value ? undefined : 'Name is required'),
        },
        columns[1],
      ],
    })
    fireEvent.doubleClick(screen.getByText('Probe B'))
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: '' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onEdit).not.toHaveBeenCalled()
    expect(screen.getByRole('alert').textContent).toBe('Name is required')
    expect(input.getAttribute('aria-invalid')).toBe('true')
  })

  it('cannot edit without onCellEdit, or in inactive rows', () => {
    setup()
    fireEvent.doubleClick(screen.getByText('Probe B'))
    expect(screen.queryByRole('textbox')).toBeNull()
  })

  it('does not open in an inactive row', () => {
    edit(vi.fn(), { isRowInactive: (row) => row.id === 'b' })
    fireEvent.doubleClick(screen.getByText('Probe B'))
    expect(screen.queryByRole('textbox')).toBeNull()
  })
})

describe('DataTable: inactive rows', () => {
  it('mutes them and keeps them out of selection', () => {
    const onChange = vi.fn()
    setup({
      selectedKeys: [],
      onSelectedKeysChange: onChange,
      isRowInactive: (row) => row.id === 'b',
    })
    expect(screen.getByText('Probe B').closest('tr')!.className).toContain(
      'data-table__row--inactive',
    )
    expect(
      (
        screen.getByRole('checkbox', {
          name: 'Select Probe B',
        }) as HTMLInputElement
      ).disabled,
    ).toBe(true)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all rows' }))
    expect(onChange).toHaveBeenLastCalledWith(['a'])
  })
})
