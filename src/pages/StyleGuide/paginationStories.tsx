import { PagingDemo } from './PagingDemo'
import type { Args, Story } from './story'

const controls: Story['controls'] = {
  totalItems: { type: 'text', initial: '200' },
  pageSizes: { type: 'boolean', initial: true },
  disabled: { type: 'boolean', initial: false },
}

const examples: Story['examples'] = [
  { name: 'First page', args: { totalItems: '200', pageSizes: true } },
  {
    name: 'Middle page',
    args: { totalItems: '200', pageSizes: true, page: '10' },
  },
  { name: 'Few pages', args: { totalItems: '30' } },
  { name: 'No results', args: { totalItems: '0' } },
  { name: 'Disabled', args: { totalItems: '200', disabled: true } },
]

const props = (args: Args) =>
  [
    args.pageSizes &&
      'pageSizeOptions={[10, 25, 50]} onPageSizeChange={setPageSize}',
    args.disabled && 'disabled',
  ]
    .filter(Boolean)
    .join(' ')

export const paginationStory: Story = {
  name: 'Pagination',
  description: 'Move between pages of results.',
  wide: true,
  controls,
  render: (args, log) => <PagingDemo args={args} log={log} />,
  code: (args) =>
    `<Pagination page={page} pageCount={20} pageSize={pageSize} onPageChange={setPage} ${props(args)} />\n<PageReport page={page} pageSize={pageSize} totalItems={${args.totalItems}} />`,
  examples,
}

export const tableFooterStory: Story = {
  name: 'Table footer',
  description: 'The bar under a table with paged results.',
  wide: true,
  controls,
  render: (args, log) => <PagingDemo args={args} log={log} footer />,
  code: (args) =>
    `<TableFooter page={page} pageSize={pageSize} totalItems={${args.totalItems}} onPageChange={setPage} ${props(args)} />`,
  examples,
}
