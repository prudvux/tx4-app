import type { ComponentProps } from 'react'
import { Button } from '@/components/Button'
import { Select, type SelectProps } from '@/components/Select'
import { FirstIcon, LastIcon, NextIcon, PreviousIcon } from './icons'
import { pageItems } from './pageItems'
import './Pagination.css'

export type PaginationProps = Omit<ComponentProps<'nav'>, 'children'> & {
  /** Counts from 1. */
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  /** With `pageSizeOptions`, shows the rows-per-page field. */
  pageSize?: number
  pageSizeOptions?: readonly number[]
  onPageSizeChange?: (pageSize: number) => void
  /** Extras for that field, such as `leftIcon`, `suffix` or another name. */
  pageSizeProps?: Pick<
    SelectProps,
    'leftIcon' | 'suffix' | 'aria-label' | 'className'
  >
  disabled?: boolean
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  pageSizeProps,
  disabled = false,
  className,
  ...props
}: PaginationProps) {
  const last = Math.max(1, pageCount)
  const current = Math.min(Math.max(1, page), last)

  const arrow = (name: string, icon: React.ReactNode, target: number) => (
    <Button
      severity="tertiary"
      size="small"
      iconOnly
      icon={icon}
      aria-label={name}
      disabled={disabled || target === current || target < 1 || target > last}
      onClick={({ currentTarget }) => {
        const nav = currentTarget.closest('nav')
        onPageChange(target)
        // An arrow that reaches the end disables itself; keep focus nearby.
        queueMicrotask(() => {
          if (currentTarget.disabled) {
            nav?.querySelector<HTMLElement>('[aria-current]')?.focus()
          }
        })
      }}
    />
  )

  return (
    <nav
      aria-label="Pagination"
      {...props}
      className={['pagination', className].filter(Boolean).join(' ')}
    >
      {arrow('First page', <FirstIcon />, 1)}
      {arrow('Previous page', <PreviousIcon />, current - 1)}
      {pageItems(current, last).map((item) =>
        typeof item === 'number' ? (
          <button
            key={item}
            type="button"
            className="pagination__page"
            aria-label={`Page ${item}`}
            aria-current={item === current ? 'page' : undefined}
            disabled={disabled}
            onClick={() => {
              if (item !== current) onPageChange(item)
            }}
          >
            {item}
          </button>
        ) : (
          <span key={item} className="pagination__gap">
            ...
          </span>
        ),
      )}
      {arrow('Next page', <NextIcon />, current + 1)}
      {arrow('Last page', <LastIcon />, last)}
      {pageSize !== undefined && pageSizeOptions && (
        <div className="pagination__size">
          <Select
            aria-label="Rows per page"
            placement="top"
            {...pageSizeProps}
            options={pageSizeOptions.map((n) => ({
              value: String(n),
              label: String(n),
            }))}
            value={String(pageSize)}
            onValueChange={(value) => onPageSizeChange?.(Number(value))}
            disabled={disabled}
          />
        </div>
      )}
    </nav>
  )
}
