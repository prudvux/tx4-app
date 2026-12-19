import type { ComponentProps, ReactNode } from 'react'
import './Pagination.css'

export type PageRange = { from: number; to: number; total: number }

export type PageReportProps = Omit<ComponentProps<'p'>, 'children'> & {
  /** Counts from 1. */
  page: number
  pageSize: number
  totalItems: number
  /** Replaces the sentence, for other wording or languages. */
  format?: (range: PageRange) => ReactNode
}

const sentence = ({ from, to, total }: PageRange) =>
  total ? `Showing ${from}-${to} of ${total} results` : 'No results'

/** "Showing 1-10 of 200 results", announced when it changes. */
export function PageReport({
  page,
  pageSize,
  totalItems,
  format = sentence,
  className,
  ...props
}: PageReportProps) {
  const pages = Math.max(1, Math.ceil(totalItems / pageSize))
  const current = Math.min(Math.max(1, page), pages)
  const from = totalItems ? (current - 1) * pageSize + 1 : 0
  const to = Math.min(current * pageSize, totalItems)

  return (
    <p
      role="status"
      {...props}
      className={['page-report', className].filter(Boolean).join(' ')}
    >
      {format({ from, to, total: totalItems })}
    </p>
  )
}
