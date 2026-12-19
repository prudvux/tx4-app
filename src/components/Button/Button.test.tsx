import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { Button } from '@/components/Button'

const button = () => screen.getByRole('button', { name: 'Save' })

describe('Button', () => {
  test('is a small primary button that does not submit by default', () => {
    render(<Button>Save</Button>)
    expect(button()).toHaveClass('button--primary', 'button--small')
    expect(button()).toHaveAttribute('type', 'button')
  })

  test.each(['primary', 'secondary', 'tertiary', 'destructive'] as const)(
    'applies the %s severity',
    (severity) => {
      render(<Button severity={severity}>Save</Button>)
      expect(button()).toHaveClass(`button--${severity}`)
    },
  )

  test.each(['small', 'medium', 'large'] as const)(
    'applies the %s size',
    (size) => {
      render(<Button size={size}>Save</Button>)
      expect(button()).toHaveClass(`button--${size}`)
    },
  )

  test('keeps icons out of its name', () => {
    render(
      <Button leftIcon={<svg />} rightIcon={<svg />}>
        Save
      </Button>,
    )
    expect(button().querySelectorAll('.button__icon')).toHaveLength(2)
  })

  test('is named by aria-label when icon only', () => {
    render(<Button iconOnly icon={<svg />} aria-label="Save" />)
    expect(button()).toHaveClass('button--icon-only')
  })

  test('passes clicks, native props and the ref through', () => {
    const onClick = vi.fn()
    const ref = createRef<HTMLButtonElement>()
    render(
      <Button ref={ref} className="mine" type="submit" onClick={onClick}>
        Save
      </Button>,
    )
    fireEvent.click(button())
    expect(onClick).toHaveBeenCalledOnce()
    expect(button()).toHaveClass('button', 'mine')
    expect(button()).toHaveAttribute('type', 'submit')
    expect(ref.current).toBe(button())
  })

  test('ignores clicks when disabled', () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    )
    fireEvent.click(button())
    expect(button()).toBeDisabled()
    expect(onClick).not.toHaveBeenCalled()
  })
})
