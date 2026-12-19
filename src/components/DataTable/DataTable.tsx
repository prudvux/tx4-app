import {
  type ComponentProps,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { Checkbox } from '@/components/Checkbox'
import { Icon } from '@/components/Icon'
import './DataTable.css'

export type SortDirection = 'ascending' | 'descending'
export type DataTableSort = { key: string; direction: SortDirection }

export type DataTableColumn<Row> = {
  key: string
  header: string
  /** What the cell shows. Without it, `row[key]` is shown. */
  render?: (row: Row) => ReactNode
  sortable?: boolean
  resizable?: boolean
  /** Numbers read best on the right. */
  align?: 'left' | 'right'
  /** Width in px. Columns without one share the room that is left. */
  width?: number
  minWidth?: number
  /** With the table's `reorderable`, set false to keep this column in place. */
  reorderable?: boolean
  /** The cell can be edited in place. Needs the table's `onCellEdit`. */
  editable?: boolean
  /** The text the editor starts with. Default: `row[key]`. */
  editValue?: (row: Row) => string
  /** Return a message to refuse a value; the editor stays open. */
  validate?: (value: string, row: Row) => string | undefined
}

export type DataTableProps<Row> = Omit<ComponentProps<'div'>, 'children'> & {
  'aria-label': string
  columns: DataTableColumn<Row>[]
  rows: Row[]
  getRowKey: (row: Row) => string
  /** Names a row's controls, for example "Probe 10.1.1". */
  getRowLabel?: (row: Row, index: number) => string
  /** Giving this turns on the checkbox column. */
  selectedKeys?: string[]
  onSelectedKeysChange?: (keys: string[]) => void
  sort?: DataTableSort | null
  onSortChange?: (sort: DataTableSort | null) => void
  onColumnWidthsChange?: (widths: Record<string, number>) => void
  /** Columns can be dragged (or moved with the arrow keys) to a new place. */
  reorderable?: boolean
  /** Order of the column keys. Without it the table keeps its own. */
  columnOrder?: string[]
  onColumnOrderChange?: (keys: string[]) => void
  /** Child rows of a row: turns on tree rows. */
  getChildRows?: (row: Row) => Row[] | undefined
  /** Detail shown under a row when it is expanded: turns on detail rows. */
  renderExpandedRow?: (row: Row) => ReactNode
  /** With `renderExpandedRow`: whether this row has detail. Default: all. */
  hasExpandedRow?: (row: Row) => boolean
  expandedKeys?: string[]
  defaultExpandedKeys?: string[]
  onExpandedKeysChange?: (keys: string[]) => void
  /** A cell was edited. The caller stores the value and passes new rows. */
  onCellEdit?: (row: Row, columnKey: string, value: string) => void
  /** Muted rows that cannot be selected or edited (archived, deactivated). */
  isRowInactive?: (row: Row) => boolean
  /** First column (and the checkbox) stay in view when the table scrolls sideways. */
  stickyFirstColumn?: boolean
  /** Enter on a focused row: open it. */
  onRowActivate?: (row: Row) => void
  /** Page Up / Page Down on a focused row. The table does not page itself. */
  onPageKey?: (direction: 'previous' | 'next') => void
  /** When this changes (for example the page number) the rows scroll back to the top. */
  scrollResetKey?: unknown
  /** Usually a `TableFooter`. */
  footer?: ReactNode
  /** Shown in place of the rows when there are none. */
  empty?: ReactNode
  /** Scrolls the rows and keeps the header in view. */
  maxHeight?: number | string
}

const CHECKBOX_WIDTH = 51 // Figma: checkbox cell
const DEFAULT_MIN_WIDTH = 60
const KEY_STEP = 10
const KEY_STEP_LARGE = 50

type Entry<Row> = {
  row: Row
  key: string
  depth: number
  isLast: boolean
  expanded: boolean
  expandable: boolean
}

type Editing = {
  rowKey: string
  columnKey: string
  value: string
  error?: string
}

/**
 * Long text is cut with an ellipsis. Pointing at it (a mouse, not a finger)
 * then shows the full text as the browser's tooltip, only if it is cut.
 */
function titleIfCut(event: PointerEvent, inner?: string) {
  if (event.pointerType !== 'mouse') return
  const cell = event.currentTarget as HTMLElement
  const text = (inner ? cell.querySelector<HTMLElement>(inner) : cell) ?? cell
  if (text.scrollWidth > text.clientWidth && text.textContent)
    cell.title = text.textContent
  else cell.removeAttribute('title')
}

/** The first column holds the expand toggle beside the content. */
function CellBody({
  first,
  children,
}: {
  first: boolean
  children: ReactNode
}) {
  return first ? (
    <div className="data-table__first">{children}</div>
  ) : (
    <>{children}</>
  )
}

/** The 16px colour dot that marks a record. */
export function DataTableDot({
  colour,
  label,
}: {
  colour: string
  /** Says what the colour means, for people who cannot see it. */
  label?: string
}) {
  return (
    <>
      <span
        className="data-table__dot"
        style={{ background: colour }}
        aria-hidden="true"
      />
      {label && <span className="data-table__sr">{label}</span>}
    </>
  )
}

export function DataTable<Row>({
  columns: columnsProp,
  rows,
  getRowKey,
  getRowLabel,
  selectedKeys,
  onSelectedKeysChange,
  sort = null,
  onSortChange,
  onColumnWidthsChange,
  reorderable = false,
  columnOrder,
  onColumnOrderChange,
  getChildRows,
  renderExpandedRow,
  hasExpandedRow,
  expandedKeys,
  defaultExpandedKeys,
  onExpandedKeysChange,
  onCellEdit,
  isRowInactive,
  stickyFirstColumn = false,
  onRowActivate,
  onPageKey,
  scrollResetKey,
  footer,
  empty,
  maxHeight,
  className,
  'aria-label': ariaLabel,
  ...props
}: DataTableProps<Row>) {
  const selectable = selectedKeys !== undefined
  const selected = new Set(selectedKeys)
  const expandable = Boolean(getChildRows || renderExpandedRow)

  const [widths, setWidths] = useState<Record<string, number>>({})
  const [active, setActive] = useState<string | null>(null)
  const [guideLeft, setGuideLeft] = useState(0)
  const [ownOrder, setOwnOrder] = useState<string[]>(() =>
    columnsProp.map((column) => column.key),
  )
  const [ownExpanded, setOwnExpanded] = useState<string[]>(
    defaultExpandedKeys ?? [],
  )
  const [dragging, setDragging] = useState<string | null>(null)
  const [dropLeft, setDropLeft] = useState<number | null>(null)
  const [moved, setMoved] = useState('')
  const [editing, setEditing] = useState<Editing | null>(null)
  const [scrolled, setScrolled] = useState({ top: false, left: false })
  const [rowFocus, setRowFocus] = useState<string | null>(null)

  const scrollRef = useRef<HTMLDivElement>(null)
  const headerCells = useRef<Record<string, HTMLTableCellElement | null>>({})
  const dataCells = useRef<Record<string, HTMLTableCellElement | null>>({})
  const resizeDrag = useRef<{
    key: string
    startX: number
    startWidth: number
  } | null>(null)
  const dropIndex = useRef(0)
  const dragMoved = useRef(false)
  const rowRefs = useRef<Record<string, HTMLTableRowElement | null>>({})
  const editDone = useRef(false)
  const restoreFocus = useRef<string | null>(null)

  // Columns in the shown order. Unknown keys are dropped; new columns go last.
  const order = columnOrder ?? ownOrder
  const columns = [
    ...order.flatMap((key) =>
      columnsProp.filter((column) => column.key === key),
    ),
    ...columnsProp.filter((column) => !order.includes(column.key)),
  ]

  const widthOf = (column: DataTableColumn<Row>) =>
    widths[column.key] ?? column.width
  const minOf = (column: DataTableColumn<Row>) =>
    column.minWidth ?? DEFAULT_MIN_WIDTH

  // ---- Rows: the tree and detail rows, flattened in the order shown. ----
  const expanded = new Set(expandedKeys ?? ownExpanded)
  const entries: Entry<Row>[] = []
  const visit = (list: Row[], depth: number) => {
    list.forEach((row, index) => {
      const key = getRowKey(row)
      const children = getChildRows?.(row) ?? []
      const hasDetail =
        Boolean(renderExpandedRow) && (hasExpandedRow?.(row) ?? true)
      const canExpand = children.length > 0 || hasDetail
      const isOpen = canExpand && expanded.has(key)
      entries.push({
        row,
        key,
        depth,
        isLast: index === list.length - 1,
        expanded: isOpen,
        expandable: canExpand,
      })
      if (isOpen && children.length > 0) visit(children, depth + 1)
    })
  }
  visit(rows, 0)

  const setExpanded = (keys: string[]) => {
    if (expandedKeys === undefined) setOwnExpanded(keys)
    onExpandedKeysChange?.(keys)
  }
  const toggleExpanded = (key: string) => {
    const current = [...expanded]
    setExpanded(
      expanded.has(key) ? current.filter((k) => k !== key) : [...current, key],
    )
  }

  // ---- Selection ----
  const selectableKeys = entries
    .filter((entry) => !isRowInactive?.(entry.row))
    .map((entry) => entry.key)
  const selectedCount = selectableKeys.filter((key) => selected.has(key)).length
  // Only the rows in view change: keys chosen on other pages stay chosen.
  const toggleAll = () => {
    const others = (selectedKeys ?? []).filter(
      (key) => !selectableKeys.includes(key),
    )
    onSelectedKeysChange?.(
      selectedCount === selectableKeys.length
        ? others
        : [...others, ...selectableKeys],
    )
  }
  const toggleRow = (key: string) =>
    onSelectedKeysChange?.(
      selected.has(key)
        ? (selectedKeys ?? []).filter((k) => k !== key)
        : [...(selectedKeys ?? []), key],
    )

  // ---- Sorting ----
  const cycleSort = (column: DataTableColumn<Row>) => {
    if (sort?.key !== column.key)
      onSortChange?.({ key: column.key, direction: 'ascending' })
    else if (sort.direction === 'ascending')
      onSortChange?.({ key: column.key, direction: 'descending' })
    else onSortChange?.(null)
  }

  // ---- Resizing ----
  const resizeTo = (column: DataTableColumn<Row>, width: number) => {
    const next = {
      ...widths,
      [column.key]: Math.max(minOf(column), Math.round(width)),
    }
    setWidths(next)
    return next
  }

  // Keep the guide line on the right edge of the column being resized. The
  // edge is read from the page, so it is measured after each layout.
  useLayoutEffect(() => {
    if (!active) return
    let left = selectable ? CHECKBOX_WIDTH : 0
    for (const column of columns) {
      left += headerCells.current[column.key]?.offsetWidth ?? 0
      if (column.key === active) break
    }
    setGuideLeft(left)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `columns` is rebuilt each render
  }, [active, widths, order, columnsProp, selectable])

  const startResize = (column: DataTableColumn<Row>, event: PointerEvent) => {
    const startWidth =
      widthOf(column) ?? headerCells.current[column.key]?.offsetWidth ?? 120
    resizeDrag.current = { key: column.key, startX: event.clientX, startWidth }
    event.currentTarget.setPointerCapture?.(event.pointerId)
    setActive(column.key)
  }

  const moveResize = (column: DataTableColumn<Row>, event: PointerEvent) => {
    if (resizeDrag.current?.key !== column.key) return
    resizeTo(
      column,
      resizeDrag.current.startWidth + event.clientX - resizeDrag.current.startX,
    )
  }

  const endResize = () => {
    if (!resizeDrag.current) return
    resizeDrag.current = null
    setActive(null)
    onColumnWidthsChange?.(widths)
  }

  const keyResize = (column: DataTableColumn<Row>, event: KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const step = event.shiftKey ? KEY_STEP_LARGE : KEY_STEP
    const current =
      widthOf(column) ?? headerCells.current[column.key]?.offsetWidth ?? 120
    const next = resizeTo(
      column,
      current + (event.key === 'ArrowRight' ? step : -step),
    )
    onColumnWidthsChange?.(next)
  }

  // ---- Reordering ----
  const canReorder = (column: DataTableColumn<Row>) =>
    reorderable && column.reorderable !== false

  const applyOrder = (keys: string[]) => {
    if (columnOrder === undefined) setOwnOrder(keys)
    onColumnOrderChange?.(keys)
  }

  const moveColumn = (key: string, to: number) => {
    const keys = columns.map((column) => column.key)
    const from = keys.indexOf(key)
    const target = Math.max(0, Math.min(keys.length - 1, to))
    if (from === -1 || from === target) return
    keys.splice(from, 1)
    keys.splice(target, 0, key)
    applyOrder(keys)
    const header = columns.find((column) => column.key === key)?.header ?? key
    setMoved(`${header} moved to position ${target + 1} of ${keys.length}`)
  }

  /** Where a column dropped at this x (in the table's own coordinates) would go. */
  const dropPlace = (x: number) => {
    let index = 0
    for (const column of columns) {
      const cell = headerCells.current[column.key]
      if (cell && cell.offsetLeft + cell.offsetWidth / 2 < x) index += 1
    }
    const before = columns[index]
    const cell = headerCells.current[before?.key ?? '']
    const last = headerCells.current[columns[columns.length - 1]?.key ?? '']
    dropIndex.current = index
    setDropLeft(
      cell ? cell.offsetLeft : last ? last.offsetLeft + last.offsetWidth : 0,
    )
  }

  const startReorder = (column: DataTableColumn<Row>, event: PointerEvent) => {
    // The sort button and the resize edge keep their own pointer use.
    if (
      (event.target as HTMLElement).closest(
        '.data-table__sort, .data-table__resize',
      )
    )
      return
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture?.(event.pointerId)
    dragMoved.current = false
    setDragging(column.key)
  }

  const moveReorder = (event: PointerEvent) => {
    if (!dragging) return
    dragMoved.current = true
    const box = scrollRef.current?.getBoundingClientRect()
    dropPlace(
      event.clientX - (box?.left ?? 0) + (scrollRef.current?.scrollLeft ?? 0),
    )
  }

  const endReorder = () => {
    if (!dragging) return
    if (!dragMoved.current) {
      setDragging(null)
      setDropLeft(null)
      return
    }
    const keys = columns.map((column) => column.key)
    const from = keys.indexOf(dragging)
    const to =
      dropIndex.current > from ? dropIndex.current - 1 : dropIndex.current
    setDragging(null)
    setDropLeft(null)
    moveColumn(dragging, to)
  }

  const keyReorder = (column: DataTableColumn<Row>, event: KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const index = columns.findIndex((item) => item.key === column.key)
    moveColumn(column.key, index + (event.key === 'ArrowRight' ? 1 : -1))
  }

  // ---- Editing in place ----
  const cellId = (rowKey: string, columnKey: string) =>
    `${rowKey}\u0000${columnKey}`

  const startEdit = (entry: Entry<Row>, column: DataTableColumn<Row>) => {
    if (!column.editable || !onCellEdit || isRowInactive?.(entry.row)) return
    const value =
      column.editValue?.(entry.row) ??
      String((entry.row as Record<string, unknown>)[column.key] ?? '')
    editDone.current = false
    setEditing({ rowKey: entry.key, columnKey: column.key, value })
  }

  const finishEdit = (
    entry: Entry<Row>,
    column: DataTableColumn<Row>,
    save: boolean,
  ) => {
    if (!editing || editDone.current) return
    if (save) {
      const error = column.validate?.(editing.value, entry.row)
      if (error) {
        setEditing({ ...editing, error })
        return
      }
      const before =
        column.editValue?.(entry.row) ??
        String((entry.row as Record<string, unknown>)[column.key] ?? '')
      if (editing.value !== before)
        onCellEdit?.(entry.row, column.key, editing.value)
    }
    editDone.current = true
    restoreFocus.current = cellId(entry.key, column.key)
    setEditing(null)
  }

  // Rows go back to the top when the caller says so (a new page).
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [scrollResetKey])

  // ---- Keyboard on rows (docs: arrows, Home / End, Page Up / Down, Enter, Space) ----
  const focusRow = (key: string | undefined) => {
    if (key) rowRefs.current[key]?.focus()
  }

  const keyRow = (entry: Entry<Row>, event: KeyboardEvent) => {
    if (event.target !== event.currentTarget) return
    const keys = entries.map((item) => item.key)
    const at = keys.indexOf(entry.key)
    const inactive = Boolean(isRowInactive?.(entry.row))
    switch (event.key) {
      case 'ArrowDown':
        focusRow(keys[Math.min(keys.length - 1, at + 1)])
        break
      case 'ArrowUp':
        focusRow(keys[Math.max(0, at - 1)])
        break
      case 'Home':
        focusRow(keys[0])
        break
      case 'End':
        focusRow(keys[keys.length - 1])
        break
      case 'PageUp':
        onPageKey?.('previous')
        break
      case 'PageDown':
        onPageKey?.('next')
        break
      case 'ArrowRight':
        if (entry.expandable && !entry.expanded) toggleExpanded(entry.key)
        break
      case 'ArrowLeft':
        if (entry.expandable && entry.expanded) toggleExpanded(entry.key)
        break
      case 'Enter':
        onRowActivate?.(entry.row)
        break
      case ' ':
        if (selectable && !inactive) toggleRow(entry.key)
        break
      case 'a':
      case 'A':
        if ((event.ctrlKey || event.metaKey) && selectable) toggleAll()
        else return
        break
      default:
        return
    }
    event.preventDefault()
  }

  // Give focus back to the cell once its editor has gone.
  useEffect(() => {
    if (editing || !restoreFocus.current) return
    dataCells.current[restoreFocus.current]?.focus()
    restoreFocus.current = null
  }, [editing])

  // One row at a time is in the tab order; arrows move between rows.
  const tabbableRow = entries.some((entry) => entry.key === rowFocus)
    ? rowFocus
    : entries[0]?.key

  const columnCount = columns.length + (selectable ? 1 : 0)
  const classes = [
    'data-table',
    reorderable && 'data-table--reorderable',
    stickyFirstColumn && 'data-table--sticky-first',
    scrolled.top && 'data-table--scrolled',
    scrolled.left && 'data-table--scrolled-x',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div {...props} className={classes}>
      <div
        ref={scrollRef}
        className="data-table__scroll"
        style={{ maxHeight }}
        onScroll={(event) => {
          const { scrollTop, scrollLeft } = event.currentTarget
          const next = { top: scrollTop > 0, left: scrollLeft > 0 }
          if (next.top !== scrolled.top || next.left !== scrolled.left)
            setScrolled(next)
        }}
      >
        <table className="data-table__table" aria-label={ariaLabel}>
          <colgroup>
            {selectable && <col style={{ width: CHECKBOX_WIDTH }} />}
            {columns.map((column) => (
              <col key={column.key} style={{ width: widthOf(column) }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {selectable && (
                <th
                  scope="col"
                  className={[
                    'data-table__cell data-table__cell--check',
                    stickyFirstColumn && 'data-table__cell--sticky',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={stickyFirstColumn ? { left: 0 } : undefined}
                >
                  <Checkbox
                    aria-label="Select all rows"
                    checked={
                      selectableKeys.length > 0 &&
                      selectedCount === selectableKeys.length
                    }
                    indeterminate={
                      selectedCount > 0 && selectedCount < selectableKeys.length
                    }
                    onChange={toggleAll}
                    disabled={selectableKeys.length === 0}
                  />
                </th>
              )}
              {columns.map((column) => {
                const direction =
                  sort?.key === column.key ? sort.direction : undefined
                const position = columns.indexOf(column)
                return (
                  <th
                    key={column.key}
                    scope="col"
                    ref={(node) => {
                      headerCells.current[column.key] = node
                    }}
                    aria-sort={
                      column.sortable ? (direction ?? 'none') : undefined
                    }
                    className={[
                      'data-table__cell',
                      'data-table__head',
                      column.align === 'right' && 'data-table__cell--right',
                      stickyFirstColumn &&
                        position === 0 &&
                        'data-table__cell--sticky',
                      (active === column.key || dragging === column.key) &&
                        'data-table__head--active',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={
                      stickyFirstColumn && position === 0
                        ? { left: selectable ? CHECKBOX_WIDTH : 0 }
                        : undefined
                    }
                    onPointerEnter={(event) =>
                      titleIfCut(event, '.data-table__head-text')
                    }
                    onPointerDown={
                      canReorder(column)
                        ? (event) => startReorder(column, event)
                        : undefined
                    }
                    onPointerMove={canReorder(column) ? moveReorder : undefined}
                    onPointerUp={canReorder(column) ? endReorder : undefined}
                    onPointerCancel={
                      canReorder(column)
                        ? () => {
                            setDragging(null)
                            setDropLeft(null)
                          }
                        : undefined
                    }
                  >
                    {canReorder(column) && (
                      <button
                        type="button"
                        className="data-table__grip"
                        aria-label={`Reorder ${column.header} column`}
                        aria-keyshortcuts="ArrowLeft ArrowRight"
                        onKeyDown={(event) => keyReorder(column, event)}
                        data-position={position + 1}
                      >
                        <svg
                          width="20"
                          height="12"
                          viewBox="0 0 20 12"
                          aria-hidden="true"
                        >
                          {[4, 10, 16].flatMap((x) =>
                            [3, 9].map((y) => (
                              <circle
                                key={`${x}-${y}`}
                                cx={x}
                                cy={y}
                                r="1.5"
                                fill="currentColor"
                              />
                            )),
                          )}
                        </svg>
                      </button>
                    )}
                    {column.sortable ? (
                      <button
                        type="button"
                        className="data-table__sort"
                        onClick={() => cycleSort(column)}
                      >
                        <span className="data-table__head-text">
                          {column.header}
                        </span>
                        <Icon
                          name={
                            direction === 'ascending'
                              ? 'arrows/angle-up'
                              : direction === 'descending'
                                ? 'arrows/angle-down'
                                : 'arrows/verticall'
                          }
                          size="small"
                        />
                      </button>
                    ) : (
                      <span className="data-table__head-text">
                        {column.header}
                      </span>
                    )}
                    {column.resizable && (
                      <div
                        role="separator"
                        aria-orientation="vertical"
                        aria-label={`Resize ${column.header}`}
                        aria-valuenow={widthOf(column)}
                        aria-valuemin={minOf(column)}
                        tabIndex={0}
                        className="data-table__resize"
                        onPointerDown={(event) => startResize(column, event)}
                        onPointerMove={(event) => moveResize(column, event)}
                        onPointerUp={endResize}
                        onPointerCancel={endResize}
                        onKeyDown={(event) => keyResize(column, event)}
                        onPointerEnter={() => {
                          if (!resizeDrag.current) setActive(column.key)
                        }}
                        onPointerLeave={(event) => {
                          if (
                            !resizeDrag.current &&
                            document.activeElement !== event.currentTarget
                          )
                            setActive(null)
                        }}
                        onFocus={() => setActive(column.key)}
                        onBlur={() => setActive(null)}
                      />
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => {
              const { row, key } = entry
              const inactive = Boolean(isRowInactive?.(row))
              const isSelected = selected.has(key)
              const label = getRowLabel?.(row, index) ?? `row ${index + 1}`
              const detail =
                entry.expanded &&
                renderExpandedRow &&
                (hasExpandedRow?.(row) ?? true)
              return [
                <tr
                  key={key}
                  ref={(node) => {
                    rowRefs.current[key] = node
                  }}
                  tabIndex={key === tabbableRow ? 0 : -1}
                  onFocus={(event) => {
                    if (event.target === event.currentTarget) setRowFocus(key)
                  }}
                  onKeyDown={(event) => keyRow(entry, event)}
                  className={[
                    isSelected && 'data-table__row--selected',
                    inactive && 'data-table__row--inactive',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {selectable && (
                    <td
                      className={[
                        'data-table__cell data-table__cell--check',
                        stickyFirstColumn && 'data-table__cell--sticky',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={stickyFirstColumn ? { left: 0 } : undefined}
                    >
                      <Checkbox
                        aria-label={`Select ${label}`}
                        checked={isSelected}
                        disabled={inactive}
                        onChange={() => toggleRow(key)}
                      />
                    </td>
                  )}
                  {columns.map((column, columnIndex) => {
                    const isEditing =
                      editing?.rowKey === key &&
                      editing.columnKey === column.key
                    const content = column.render
                      ? column.render(row)
                      : ((row as Record<string, ReactNode>)[column.key] ?? '')
                    const canEdit = Boolean(
                      column.editable && onCellEdit && !inactive,
                    )
                    const first = columnIndex === 0 && expandable
                    return (
                      <td
                        key={column.key}
                        ref={(node) => {
                          dataCells.current[cellId(key, column.key)] = node
                        }}
                        className={[
                          'data-table__cell',
                          column.align === 'right' && 'data-table__cell--right',
                          stickyFirstColumn &&
                            columnIndex === 0 &&
                            'data-table__cell--sticky',
                          canEdit && 'data-table__cell--editable',
                          isEditing && 'data-table__cell--editing',
                          first &&
                            entry.depth > 0 &&
                            'data-table__cell--branch',
                          first &&
                            entry.isLast &&
                            'data-table__cell--last-child',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        style={{
                          ...(first
                            ? ({
                                '--data-table-depth': entry.depth,
                              } as React.CSSProperties)
                            : null),
                          ...(stickyFirstColumn && columnIndex === 0
                            ? { left: selectable ? CHECKBOX_WIDTH : 0 }
                            : null),
                        }}
                        onPointerEnter={(event) => titleIfCut(event)}
                        tabIndex={canEdit && !isEditing ? 0 : undefined}
                        onDoubleClick={
                          canEdit ? () => startEdit(entry, column) : undefined
                        }
                        onKeyDown={
                          canEdit && !isEditing
                            ? (event) => {
                                if (event.target !== event.currentTarget) return
                                if (
                                  event.key === 'Enter' ||
                                  event.key === 'F2'
                                ) {
                                  event.preventDefault()
                                  startEdit(entry, column)
                                }
                              }
                            : undefined
                        }
                      >
                        {first && (
                          <span
                            className="data-table__branch"
                            aria-hidden="true"
                          />
                        )}
                        <CellBody first={first}>
                          {first &&
                            (entry.expandable ? (
                              <button
                                type="button"
                                className="data-table__toggle"
                                aria-expanded={entry.expanded}
                                aria-label={`${entry.expanded ? 'Collapse' : 'Expand'} ${label}`}
                                onClick={() => toggleExpanded(key)}
                              >
                                <Icon
                                  name="arrows/chevron-right"
                                  size="small"
                                />
                              </button>
                            ) : (
                              <span
                                className="data-table__toggle-space"
                                aria-hidden="true"
                              />
                            ))}
                          {isEditing ? (
                            <input
                              className="data-table__editor"
                              aria-label={`Edit ${column.header}`}
                              aria-invalid={editing.error ? true : undefined}
                              aria-describedby={
                                editing.error
                                  ? `${cellId(key, column.key)}-error`
                                  : undefined
                              }
                              value={editing.value}
                              ref={(node) => {
                                if (node && !node.dataset.ready) {
                                  node.dataset.ready = 'true'
                                  node.focus()
                                  node.select()
                                }
                              }}
                              onChange={(event) =>
                                setEditing({
                                  ...editing,
                                  value: event.target.value,
                                  error: undefined,
                                })
                              }
                              onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                  event.preventDefault()
                                  finishEdit(entry, column, true)
                                } else if (event.key === 'Escape') {
                                  event.preventDefault()
                                  finishEdit(entry, column, false)
                                }
                              }}
                              onBlur={() =>
                                finishEdit(entry, column, !editing.error)
                              }
                            />
                          ) : (
                            content
                          )}
                        </CellBody>
                        {isEditing && editing.error && (
                          <span
                            id={`${cellId(key, column.key)}-error`}
                            className="data-table__error"
                            role="alert"
                          >
                            {editing.error}
                          </span>
                        )}
                      </td>
                    )
                  })}
                </tr>,
                detail ? (
                  <tr key={`${key}-detail`} className="data-table__detail">
                    <td colSpan={columnCount}>{renderExpandedRow?.(row)}</td>
                  </tr>
                ) : null,
              ]
            })}
          </tbody>
        </table>
        {entries.length === 0 && empty && (
          <div className="data-table__empty">{empty}</div>
        )}
        {active && (
          <div
            className="data-table__guide"
            style={{ left: guideLeft }}
            aria-hidden="true"
          >
            <span className="data-table__guide-handle">
              <Icon name="arrows/left-right" size="large" />
            </span>
          </div>
        )}
        {dropLeft !== null && (
          <div
            className="data-table__drop"
            style={{ left: dropLeft }}
            aria-hidden="true"
          />
        )}
      </div>
      {footer && <div className="data-table__footer">{footer}</div>}
      <span className="data-table__sr" role="status" aria-live="polite">
        {moved}
      </span>
    </div>
  )
}
