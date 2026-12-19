import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { Search } from '@/components/Search'

const input = () => screen.getByRole('searchbox')
const type = (value: string) => fireEvent.change(input(), { target: { value } })
const clearButton = () => screen.queryByRole('button', { name: 'Clear search' })

describe('Search', () => {
  test('is named by its label, or by aria-label', () => {
    const { unmount } = render(<Search label="Samples" required />)
    expect(input()).toHaveAccessibleName('Samples')
    expect(input()).toBeRequired()
    unmount()
    render(<Search aria-label="Find a test" />)
    expect(input()).toHaveAccessibleName('Find a test')
  })

  test.each(['normal', 'large'] as const)('applies the %s size', (size) => {
    const { container } = render(<Search label="S" size={size} />)
    expect(container.firstChild).toHaveClass(`input-text--${size}`)
  })

  test('passes through className, ref and native props', () => {
    const ref = createRef<HTMLInputElement>()
    const { container } = render(
      <Search label="S" className="extra" ref={ref} name="q" />,
    )
    expect(container.firstChild).toHaveClass('extra')
    expect(ref.current).toBe(input())
    expect(input()).toHaveAttribute('name', 'q')
    expect(input()).toHaveAttribute('placeholder', 'Search')
  })

  test('describes the input with the unit and the error message', () => {
    render(<Search label="S" suffix="kN" error="Enter a number" />)
    expect(input()).toHaveAccessibleDescription('kN Enter a number')
    expect(input()).toBeInvalid()
  })

  test('runs the search on Enter', () => {
    const onSearch = vi.fn()
    render(<Search label="S" onSearch={onSearch} />)
    type('steel')
    fireEvent.keyDown(input(), { key: 'Enter' })
    expect(onSearch).toHaveBeenCalledWith('steel')
  })

  test('shows the clear button only with a value, and clears', () => {
    const onClear = vi.fn()
    render(<Search label="S" onClear={onClear} />)
    expect(clearButton()).not.toBeInTheDocument()
    type('steel')
    fireEvent.click(clearButton()!)
    expect(input()).toHaveValue('')
    expect(input()).toHaveFocus()
    expect(onClear).toHaveBeenCalledOnce()
  })

  test('clears a controlled value through onChange', () => {
    function Controlled() {
      const [value, setValue] = useState('steel')
      return (
        <Search
          label="S"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      )
    }
    render(<Controlled />)
    fireEvent.keyDown(input(), { key: 'Escape' })
    expect(input()).toHaveValue('')
    expect(clearButton()).not.toBeInTheDocument()
  })

  test('lets Escape through when there is nothing to clear', () => {
    render(<Search label="S" />)
    expect(fireEvent.keyDown(input(), { key: 'Escape' })).toBe(true)
  })

  test.each([{ disabled: true }, { readOnly: true }, { loading: true }])(
    'hides the clear button when %o',
    (props) => {
      render(<Search label="S" defaultValue="steel" {...props} />)
      expect(clearButton()).not.toBeInTheDocument()
    },
  )

  test.each([{ disabled: true }, { readOnly: true }])(
    'keeps the value on Escape when %o',
    (props) => {
      render(<Search label="S" defaultValue="steel" {...props} />)
      fireEvent.keyDown(input(), { key: 'Escape' })
      expect(input()).toHaveValue('steel')
    },
  )

  test('announces loading', () => {
    render(<Search label="S" loading />)
    expect(input()).toHaveAttribute('aria-busy', 'true')
    expect(input()).toHaveAttribute('placeholder', 'Searching...')
    expect(screen.getByRole('status')).toHaveTextContent('Searching...')
  })

  test('follows a form reset', () => {
    render(
      <form>
        <Search label="S" />
      </form>,
    )
    type('steel')
    fireEvent.reset(input().closest('form')!)
    expect(clearButton()).not.toBeInTheDocument()
  })
})
