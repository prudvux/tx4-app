import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Accordion } from './Accordion'

const button = () => screen.getByRole('button', { name: 'Header' })

describe('Accordion', () => {
  it('is closed by default, and opens and closes on click', () => {
    const onOpenChange = vi.fn()
    render(
      <Accordion header="Header" onOpenChange={onOpenChange}>
        Body
      </Accordion>,
    )
    expect(button()).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('region')).toBeNull()

    fireEvent.click(button())
    expect(screen.getByRole('region', { name: 'Header' })).toHaveTextContent(
      'Body',
    )
    expect(button()).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(button())
    expect(screen.queryByRole('region')).toBeNull()
    expect(onOpenChange.mock.calls).toEqual([[true], [false]])
  })

  it('can start open', () => {
    render(
      <Accordion header="Header" defaultOpen>
        Body
      </Accordion>,
    )
    expect(screen.getByRole('region')).toBeVisible()
  })

  it('follows the open prop when it is controlled', () => {
    const onOpenChange = vi.fn()
    render(
      <Accordion header="Header" open={false} onOpenChange={onOpenChange}>
        Body
      </Accordion>,
    )
    fireEvent.click(button())
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(button()).toHaveAttribute('aria-expanded', 'false')
  })

  it('is closed and does not respond when disabled', () => {
    const onOpenChange = vi.fn()
    render(
      <Accordion header="Header" open disabled onOpenChange={onOpenChange}>
        Body
      </Accordion>,
    )
    fireEvent.click(button())
    expect(button()).toBeDisabled()
    expect(screen.queryByRole('region')).toBeNull()
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('names the button by the header and describes it by the subheading', () => {
    render(
      <Accordion header="Header" subheading="Subheading">
        Body
      </Accordion>,
    )
    expect(button()).toHaveAccessibleDescription('Subheading')
  })

  it('uses the chosen heading level, and passes ref and props through', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Accordion
        ref={ref}
        className="extra"
        header="Header"
        headingLevel={2}
        data-id="a"
      >
        Body
      </Accordion>,
    )
    expect(screen.getByRole('heading', { level: 2 })).toContainElement(button())
    expect(ref.current).toHaveClass('accordion', 'extra')
    expect(ref.current).toHaveAttribute('data-id', 'a')
  })
})

describe('Accordion variants', () => {
  it('is filled unless told otherwise', () => {
    const { container } = render(<Accordion header="H">Body</Accordion>)
    expect(container.firstElementChild).toHaveClass('accordion--filled')
  })

  it('divided opens and closes with a chevron that turns', () => {
    const { container } = render(
      <Accordion variant="divided" header="Advanced Tracking Parameters">
        <label>
          Sensitivity <input />
        </label>
      </Accordion>,
    )
    expect(container.firstElementChild).toHaveClass('accordion--divided')
    const button = screen.getByRole('button', {
      name: 'Advanced Tracking Parameters',
    })
    const chevron = () => button.querySelector('svg')!.innerHTML
    const down = chevron()
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(chevron()).not.toBe(down)
    expect(screen.getByRole('textbox')).toBeVisible()
  })
})
