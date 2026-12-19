import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from '@/App'

test('opens on the start screen', () => {
  render(<App />)
  expect(
    screen.getByRole('heading', { name: 'Hello Manfred' }),
  ).toBeInTheDocument()
})
