import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Icon } from '@/components/Icon'

test.each([
  ['small', '16'],
  ['medium', '24'],
  ['large', '32'],
] as const)('draws the %s size', (size, pixels) => {
  const { container } = render(<Icon name="system/search" size={size} />)
  const svg = container.querySelector('svg')!
  expect(svg).toHaveAttribute('width', pixels)
  expect(svg).toHaveAttribute('aria-hidden', 'true')
  expect(svg.querySelector('path')).toBeInTheDocument()
})

test('is an image with a name when labelled', () => {
  render(<Icon name="system/search" label="Search" />)
  expect(screen.getByRole('img', { name: 'Search' })).toBeInTheDocument()
})

test('keeps the colours of a multicolour icon', () => {
  const { container } = render(<Icon name="navigation/flag-english" />)
  expect(container.querySelector('path[fill="#c9102e"]')).toBeInTheDocument()
})
