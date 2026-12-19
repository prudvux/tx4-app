import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'
import { Tag } from './Tag'

const tag = () => screen.getByText('Draft').closest('.tag')!

describe('Tag', () => {
  it('is orange and regular by default, and is not interactive', () => {
    render(<Tag>Draft</Tag>)
    expect(tag()).toHaveClass('tag--orange', 'tag--regular')
    expect(screen.queryByRole('button')).toBeNull()
    expect(tag()).not.toHaveAttribute('tabindex')
  })

  it.each([
    'orange',
    'blue',
    'cyan',
    'pink',
    'purple',
    'red',
    'neutral',
    'green',
  ] as const)('applies the %s colour', (color) => {
    render(<Tag color={color}>Draft</Tag>)
    expect(tag()).toHaveClass(`tag--${color}`)
    expect(tag()).not.toHaveAttribute('color')
  })

  it('applies the large size', () => {
    render(<Tag size="large">Draft</Tag>)
    expect(tag()).toHaveClass('tag--large')
  })

  it('hides the icon from assistive technology', () => {
    render(<Tag icon={<svg data-testid="icon" />}>Draft</Tag>)
    expect(screen.getByTestId('icon').parentElement).toHaveAttribute(
      'aria-hidden',
      'true',
    )
  })

  it('keeps the full text as a title, and passes ref and props through', () => {
    const ref = createRef<HTMLSpanElement>()
    render(
      <Tag ref={ref} className="extra" id="status">
        Draft
      </Tag>,
    )
    expect(screen.getByTitle('Draft')).toBeInTheDocument()
    expect(ref.current).toHaveClass('tag', 'extra')
    expect(ref.current).toHaveAttribute('id', 'status')
  })
})
