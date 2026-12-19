export type PageItem = number | 'gap-start' | 'gap-end'

/**
 * The first two and last two pages, plus the current one and its neighbours.
 * A gap that would hide only one page shows that page instead.
 */
export function pageItems(page: number, pageCount: number): PageItem[] {
  const wanted = [1, 2, page - 1, page, page + 1, pageCount - 1, pageCount]
  const shown = [...new Set(wanted)]
    .filter((n) => n >= 1 && n <= pageCount)
    .sort((a, b) => a - b)

  const items: PageItem[] = []
  let previous = 0
  for (const n of shown) {
    if (n - previous === 2) items.push(n - 1)
    else if (n - previous > 2) items.push(n <= page ? 'gap-start' : 'gap-end')
    items.push(n)
    previous = n
  }
  return items
}
