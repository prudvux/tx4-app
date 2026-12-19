import { useState } from 'react'
import { PageReport, Pagination } from '@/components/Pagination'
import { TableFooter } from '@/components/TableFooter'
import type { Args } from './story'

// Both components are controlled, so the preview holds the page.
export function PagingDemo({
  args,
  log,
  footer,
}: {
  args: Args
  log: (event: string) => void
  footer?: boolean
}) {
  const [page, setPage] = useState(Number(args.page) || 1)
  const [pageSize, setPageSize] = useState(10)
  const total = Number(args.totalItems) || 0
  const shared = {
    page,
    pageSize,
    pageSizeOptions: args.pageSizes ? [10, 25, 50] : undefined,
    disabled: Boolean(args.disabled),
    onPageChange: (next: number) => {
      setPage(next)
      log(`onPageChange ${next}`)
    },
    onPageSizeChange: (size: number) => {
      setPageSize(size)
      setPage(1)
      log(`onPageSizeChange ${size}`)
    },
  }

  if (footer) return <TableFooter {...shared} totalItems={total} />
  return (
    <>
      <Pagination {...shared} pageCount={Math.ceil(total / pageSize)} />
      <PageReport page={page} pageSize={pageSize} totalItems={total} />
    </>
  )
}
