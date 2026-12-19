import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Logo, logos, type LogoName } from '@/components/Logo'

test.each(Object.keys(logos) as LogoName[])('draws %s', (name) => {
  render(<Logo name={name} />)
  expect(screen.getByRole('img').children.length).toBeGreaterThan(0)
})

test('keeps its proportions when the height is set', () => {
  render(<Logo name="roell-logo" height={72} />)
  expect(screen.getByRole('img')).toHaveAttribute('width', '320')
})
