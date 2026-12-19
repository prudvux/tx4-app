import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import StyleGuidePage from './StyleGuidePage'
import { parseTokens, textStyles, tokens } from './tokens'

test('parses tokens, follows aliases and keeps the base value', () => {
  const parsed = parseTokens(
    '/* A */ :root { --a: #fff; --b: var(--a); } :root { --a: #000; }',
  )
  expect(parsed).toEqual([
    { name: '--a', value: '#fff', resolved: '#fff', section: 'A' },
    { name: '--b', value: 'var(--a)', resolved: '#fff', section: 'A' },
  ])
})

test('reads global.css', () => {
  expect(tokens.map((t) => t.name)).toContain('--action-idle')
  expect(textStyles).toContain('text-heading-h1')
})

test('filters colours', () => {
  render(<StyleGuidePage section="colours" />)
  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'action-idle' },
  })
  expect(screen.getByText('--action-idle')).toBeInTheDocument()
  expect(screen.queryByText('--border-light')).not.toBeInTheDocument()
})

test('controls change the preview, the code and the action log', () => {
  const { container } = render(<StyleGuidePage section="search" />)
  const playground = within(
    container.querySelector<HTMLElement>('.sg-playground')!,
  )
  fireEvent.click(playground.getByRole('combobox', { name: /size/ }))
  fireEvent.click(playground.getByRole('option', { name: 'large' }))
  expect(container.querySelector('.sg-canvas .search')).toHaveClass(
    'input-text--large',
  )
  expect(container.querySelector('pre')).toHaveTextContent('size="large"')

  const input = playground.getByRole('searchbox')
  fireEvent.change(input, { target: { value: 'steel' } })
  fireEvent.keyDown(input, { key: 'Enter' })
  expect(
    within(screen.getByRole('list', { name: 'Actions' })).getByText(
      'onSearch "steel"',
    ),
  ).toBeInTheDocument()
})

test.each(['typography', 'spacing', 'radius', 'elevation', 'layout'])(
  'renders the %s page',
  (section) => {
    render(<StyleGuidePage section={section} />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  },
)

test('filters icons by name', () => {
  render(<StyleGuidePage section="icons" />)
  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'trash' },
  })
  expect(screen.getByRole('button', { name: 'trash' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'home' })).not.toBeInTheDocument()
})

test('shows the logos', () => {
  render(<StyleGuidePage section="logos" />)
  const main = within(screen.getByRole('main'))
  expect(main.getAllByRole('img')).toHaveLength(3)
})

test('finds a page in the navigation', () => {
  render(<StyleGuidePage section="colours" />)
  const nav = within(screen.getByRole('navigation', { name: 'Design system' }))
  fireEvent.change(nav.getByRole('textbox', { name: 'Find a page' }), {
    target: { value: 'test card' },
  })
  expect(nav.getByRole('link', { name: 'Test card' })).toBeInTheDocument()
  expect(nav.queryByRole('link', { name: 'Colours' })).not.toBeInTheDocument()
})
