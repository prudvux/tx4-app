import type { ComponentProps } from 'react'
import {
  PageReport,
  Pagination,
  type PageReportProps,
  type PaginationProps,
} from '@/components/Pagination'
import './TableFooter.css'

export type TableFooterProps = Omit<ComponentProps<'div'>, 'children'> &
  Pick<
    PaginationProps,
    | 'page'
    | 'onPageChange'
    | 'pageSizeOptions'
    | 'onPageSizeChange'
    | 'pageSizeProps'
    | 'disabled'
  > & {
    pageSize: number
    totalItems: number
    formatReport?: PageReportProps['format']
  }

/** The bar under a table: what is shown, and the way to the rest. */
export function TableFooter({
  page,
  pageSize,
  totalItems,
  formatReport,
  onPageChange,
  pageSizeOptions,
  onPageSizeChange,
  pageSizeProps,
  disabled,
  className,
  ...props
}: TableFooterProps) {
  return (
    <div
      {...props}
      className={['table-footer', className].filter(Boolean).join(' ')}
    >
      <PageReport
        page={page}
        pageSize={pageSize}
        totalItems={totalItems}
        format={formatReport}
      />
      <Pagination
        page={page}
        pageCount={Math.ceil(totalItems / pageSize)}
        onPageChange={onPageChange}
        pageSize={pageSize}
        pageSizeOptions={pageSizeOptions}
        onPageSizeChange={onPageSizeChange}
        pageSizeProps={pageSizeProps}
        disabled={disabled}
      />
    </div>
  )
}
