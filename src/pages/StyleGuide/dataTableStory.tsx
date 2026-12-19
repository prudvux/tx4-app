import { useState } from 'react'
import {
  DataTable,
  DataTableDot,
  type DataTableColumn,
  type DataTableSort,
} from '@/components/DataTable'
import { EmptyState } from '@/components/EmptyState'
import { TableFooter } from '@/components/TableFooter'
import type { Story } from './story'

type Row = {
  id: string
  no: number
  colour: string
  name: string
  young: string
  date: string
  bruch: string
  engineer: string
  breakN: string
  kids?: Row[]
}

const engineers = [
  'Groner, Lars',
  'Chen, Wei',
  'Johnson, Mark',
  'Smith, Emily',
  'Kim, Jae',
]
const dots = [
  '#f0abfc',
  '#fde68a',
  '#93c5fd',
  '#86efac',
  '#c4b5fd',
  '#67e8f9',
  '#fdba74',
  '#fda4af',
]
const baseRows: Row[] = Array.from({ length: 32 }, (_, i) => ({
  id: String(i + 1),
  no: i + 1,
  colour: dots[i % dots.length],
  name: `Probe ${5 + (i % 7)}.1.${(i % 12) + 1}`,
  young: '-',
  date: `13.3.2024, 10:${String(10 + i).padStart(2, '0')}:${String((i * 7) % 60).padStart(2, '0')}`,
  bruch: `${(425 + i * 3.37).toFixed(2)}e-3`,
  engineer: engineers[i % engineers.length],
  breakN: (425.68 + i * 4.4).toFixed(2),
}))

/** Every fifth row becomes a series that holds the next three. */
function toTree(rows: Row[]): Row[] {
  const out: Row[] = []
  for (let i = 0; i < rows.length; i += 4) {
    const [head, ...kids] = rows.slice(i, i + 4)
    out.push(kids.length ? { ...head, kids } : head)
  }
  return out
}

type Mode = 'flat' | 'tree' | 'detail'

const baseColumns: DataTableColumn<Row>[] = [
  {
    key: 'no',
    header: 'No.',
    sortable: true,
    width: 180,
    render: (row) => (
      <>
        <DataTableDot colour={row.colour} />
        {row.no}
      </>
    ),
  },
  { key: 'name', header: 'Name', resizable: true, width: 150 },
  { key: 'young', header: 'Begin of Young’s mod', resizable: true, width: 190 },
  {
    key: 'date',
    header: 'Date and Time',
    sortable: true,
    resizable: true,
    width: 190,
  },
  { key: 'bruch', header: 'Bruch kN', resizable: true, width: 180 },
  { key: 'engineer', header: 'Appl. Eng.', resizable: true, width: 180 },
  { key: 'breakN', header: 'Break N', resizable: true },
]

function Demo({
  selectable,
  sortable,
  resizable,
  reorderable,
  editable,
  mode,
  none,
  log,
}: {
  selectable: boolean
  sortable: boolean
  resizable: boolean
  reorderable: boolean
  editable: boolean
  mode: Mode
  none: boolean
  log: (event: string) => void
}) {
  const [data, setData] = useState<Row[]>(baseRows)
  const [selected, setSelected] = useState<string[]>(['1', '3'])
  const [sort, setSort] = useState<DataTableSort | null>(null)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const sorted = [...data]
  if (sort) {
    const key = sort.key as 'no' | 'date'
    sorted.sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0))
    if (sort.direction === 'descending') sorted.reverse()
  }
  const paged = sorted.slice((page - 1) * pageSize, page * pageSize)
  const shown = none ? [] : mode === 'tree' ? toTree(paged) : paged

  return (
    <DataTable
      aria-label="Specimens"
      columns={baseColumns.map((column) => ({
        ...column,
        sortable: sortable && column.sortable,
        resizable: resizable && column.resizable,
        editable:
          editable && (column.key === 'name' || column.key === 'engineer'),
        validate:
          column.key === 'name'
            ? (value) => (value.trim() ? undefined : 'A name is required')
            : undefined,
      }))}
      rows={shown}
      getRowKey={(row) => row.id}
      getRowLabel={(row) => row.name}
      selectedKeys={selectable ? selected : undefined}
      onSelectedKeysChange={(keys) => {
        setSelected(keys)
        log(`${keys.length} selected`)
      }}
      sort={sort}
      onSortChange={(next) => {
        setSort(next)
        log(next ? `sort ${next.key} ${next.direction}` : 'sort cleared')
      }}
      onColumnWidthsChange={(widths) => log(`widths ${JSON.stringify(widths)}`)}
      reorderable={reorderable}
      onColumnOrderChange={(keys) => log(`order ${keys.join(', ')}`)}
      getChildRows={mode === 'tree' ? (row) => row.kids : undefined}
      renderExpandedRow={
        mode === 'detail'
          ? (row) => (
              <dl style={{ display: 'flex', gap: 48, margin: 0 }}>
                <div>
                  <dt>Operator</dt>
                  <dd style={{ margin: 0 }}>{row.engineer}</dd>
                </div>
                <div>
                  <dt>Machine</dt>
                  <dd style={{ margin: 0 }}>Z050 · cell {row.no}</dd>
                </div>
                <div>
                  <dt>Note</dt>
                  <dd style={{ margin: 0 }}>Conditioned 24 h at 23 °C.</dd>
                </div>
              </dl>
            )
          : undefined
      }
      onCellEdit={(row, key, value) => {
        setData((rows) =>
          rows.map((item) =>
            item.id === row.id ? { ...item, [key]: value } : item,
          ),
        )
        log(`edited ${row.name} ${key}: ${value}`)
      }}
      isRowInactive={(row) => row.no % 11 === 0}
      empty={
        <EmptyState
          type="empty"
          size="card"
          illustration={null}
          action={undefined}
        />
      }
      footer={
        <TableFooter
          page={page}
          pageSize={pageSize}
          totalItems={none ? 0 : data.length}
          onPageChange={setPage}
          pageSizeOptions={[10, 20, 50]}
          onPageSizeChange={(size) => {
            setPageSize(size)
            setPage(1)
          }}
        />
      }
    />
  )
}

export const dataTableStory: Story = {
  name: 'Data table',
  description:
    'A table of records. Turn on column reorder, resizing, rows that expand (tree or detail) and editing in place.',
  wide: true,
  controls: {
    rows: {
      type: 'select',
      initial: 'flat',
      options: ['flat', 'tree', 'detail'],
    },
    selectable: { type: 'boolean', initial: true },
    sortable: { type: 'boolean', initial: true },
    resizable: { type: 'boolean', initial: true },
    reorderable: { type: 'boolean', initial: false },
    editable: { type: 'boolean', initial: false },
    none: { type: 'boolean', initial: false },
  },
  render: (args, log) => (
    <Demo
      key={Object.values(args).join('-')}
      selectable={Boolean(args.selectable)}
      sortable={Boolean(args.sortable)}
      resizable={Boolean(args.resizable)}
      reorderable={Boolean(args.reorderable)}
      editable={Boolean(args.editable)}
      mode={args.rows === 'tree' || args.rows === 'detail' ? args.rows : 'flat'}
      none={Boolean(args.none)}
      log={log}
    />
  ),
  code: (args) =>
    `<DataTable\n  aria-label="Specimens"\n  columns={columns}   // { key, header, render?, sortable?, resizable?, editable?, validate?, width? }\n  rows={rows}\n  getRowKey={(row) => row.id}${args.selectable ? '\n  selectedKeys={selected}\n  onSelectedKeysChange={setSelected}' : ''}${args.reorderable ? '\n  reorderable' : ''}${args.rows === 'tree' ? '\n  getChildRows={(row) => row.kids}' : ''}${args.rows === 'detail' ? '\n  renderExpandedRow={(row) => <Detail row={row} />}' : ''}${args.editable ? '\n  onCellEdit={(row, key, value) => save(row, key, value)}' : ''}\n  sort={sort}\n  onSortChange={setSort}\n  footer={<TableFooter … />}\n/>`,
  examples: [
    {
      name: 'selectable, sortable, resizable',
      args: {
        rows: 'flat',
        selectable: true,
        sortable: true,
        resizable: true,
        reorderable: false,
        editable: false,
        none: false,
      },
    },
    {
      name: 'reorderable columns',
      args: {
        rows: 'flat',
        selectable: true,
        sortable: true,
        resizable: true,
        reorderable: true,
        editable: false,
        none: false,
      },
    },
    {
      name: 'tree rows',
      args: {
        rows: 'tree',
        selectable: true,
        sortable: true,
        resizable: true,
        reorderable: false,
        editable: false,
        none: false,
      },
    },
    {
      name: 'detail rows',
      args: {
        rows: 'detail',
        selectable: false,
        sortable: true,
        resizable: true,
        reorderable: false,
        editable: false,
        none: false,
      },
    },
    {
      name: 'edit in place (Name, Appl. Eng.)',
      args: {
        rows: 'flat',
        selectable: false,
        sortable: false,
        resizable: false,
        reorderable: false,
        editable: true,
        none: false,
      },
    },
    {
      name: 'plain',
      args: {
        rows: 'flat',
        selectable: false,
        sortable: false,
        resizable: false,
        reorderable: false,
        editable: false,
        none: false,
      },
    },
    {
      name: 'no rows',
      args: {
        rows: 'flat',
        selectable: true,
        sortable: true,
        resizable: true,
        reorderable: false,
        editable: false,
        none: true,
      },
    },
  ],
}
