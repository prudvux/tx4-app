import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Card, CardFooter, CardHeader, CardImage, CardStatus, CardTag } from '.'

describe('Card', () => {
  it('renders header, content and footer in an article', () => {
    render(
      <Card
        header={<CardHeader title="Machine" subtitle="Tensile" />}
        footer={
          <CardFooter metadata="Updated" actions={<button>Open</button>} />
        }
      >
        Body text
      </Card>,
    )
    expect(screen.getByRole('article')).toBeTruthy()
    expect(
      screen.getByRole('heading', { name: 'Machine', level: 3 }),
    ).toBeTruthy()
    expect(screen.getByText('Tensile')).toBeTruthy()
    expect(screen.getByText('Body text')).toBeTruthy()
    expect(screen.getByText('Updated')).toBeTruthy()
  })

  it('applies direction, selected and dimmed looks', () => {
    const { container, rerender } = render(<Card />)
    const card = container.firstElementChild!
    expect(card.className).toContain('card--vertical')
    expect(card.querySelector('.card__strip')).toBeTruthy()
    rerender(
      <Card direction="left-horizontal" selected dimmed colorStrip={false} />,
    )
    expect(card.className).toContain('card--left-horizontal')
    expect(card.className).toContain('card--selected')
    expect(card.className).toContain('card--dimmed')
    expect(card.querySelector('.card__strip')).toBeNull()
  })

  it('places the media on the chosen side and ignores it when vertical', () => {
    const media = <CardImage alt="Machine" src="x.png" />
    const { container, rerender } = render(
      <Card direction="left-horizontal" media={media} />,
    )
    const kids = () => Array.from(container.firstElementChild!.children)
    expect(kids()[1].className).toContain('card__media')
    rerender(<Card direction="right-horizontal" media={media} />)
    expect(kids().at(-1)!.className).toContain('card__media')
    rerender(<Card direction="vertical" media={media} />)
    expect(container.querySelector('.card__media')).toBeNull()
  })

  it('is selectable through one named button and keeps inner buttons working', () => {
    const onSelect = vi.fn()
    const onOpen = vi.fn()
    render(
      <Card
        selected
        select={{ label: 'Select machine', onSelect }}
        footer={<CardFooter actions={<button onClick={onOpen}>Open</button>} />}
      />,
    )
    const select = screen.getByRole('button', { name: 'Select machine' })
    expect(select.getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(select)
    expect(onSelect).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: 'Open' }))
    expect(onOpen).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it('has no select button without select', () => {
    render(<Card />)
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('passes props through', () => {
    render(<Card data-testid="c" className="x" />)
    expect(screen.getByTestId('c').className).toContain('x')
  })
})

describe('CardHeader', () => {
  it('sets the heading level, icon and actions', () => {
    render(
      <CardHeader
        title="T"
        headingLevel={2}
        icon={<i data-testid="i" />}
        actions={<button>More</button>}
      />,
    )
    expect(screen.getByRole('heading', { level: 2 })).toBeTruthy()
    expect(screen.getByTestId('i')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'More' })).toBeTruthy()
  })
})

describe('CardTag', () => {
  it('is plain text without onClick', () => {
    render(<CardTag>Tag</CardTag>)
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('is a toggle button with onClick', () => {
    const onClick = vi.fn()
    render(
      <CardTag selected onClick={onClick}>
        Tag
      </CardTag>,
    )
    const tag = screen.getByRole('button', { name: 'Tag' })
    expect(tag.getAttribute('aria-pressed')).toBe('true')
    expect(tag.className).toContain('card__tag--selected')
    fireEvent.click(tag)
    expect(onClick).toHaveBeenCalled()
  })
})

describe('CardStatus', () => {
  it('shows the tone and an optional dot', () => {
    const { container, rerender } = render(<CardStatus>Active</CardStatus>)
    expect(container.querySelector('.card__status--success')).toBeTruthy()
    expect(container.querySelector('.card__status-dot')).toBeTruthy()
    rerender(
      <CardStatus tone="danger" showDot={false}>
        Fault
      </CardStatus>,
    )
    expect(container.querySelector('.card__status--danger')).toBeTruthy()
    expect(container.querySelector('.card__status-dot')).toBeNull()
  })
})

describe('CardImage', () => {
  it('sets the alt text and the aspect ratio', () => {
    const { container } = render(
      <CardImage alt="Press" src="x.png" aspectRatio="16:9" />,
    )
    expect(screen.getByAltText('Press')).toBeTruthy()
    expect((container.firstElementChild as HTMLElement).style.aspectRatio).toBe(
      '16 / 9',
    )
  })

  it('leaves the ratio alone for auto', () => {
    const { container } = render(<CardImage alt="" src="x.png" />)
    expect((container.firstElementChild as HTMLElement).style.aspectRatio).toBe(
      '',
    )
  })
})
