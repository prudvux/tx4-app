import { fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { DetailDrawer } from '@/components/DetailDrawer'

const noop = () => {}

function Host({ variant }: { variant?: 'overlay' }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open specimen
      </button>
      <DetailDrawer
        variant={variant}
        open={open}
        onClose={() => setOpen(false)}
        title="Specimen A1"
      >
        Body
      </DetailDrawer>
    </>
  )
}

function open() {
  const trigger = screen.getByRole('button', { name: 'Open specimen' })
  trigger.focus()
  fireEvent.click(trigger)
  return trigger
}

describe('DetailDrawer', () => {
  test('renders nothing while closed', () => {
    render(<DetailDrawer open={false} onClose={noop} title="T" />)
    expect(screen.queryByRole('complementary')).toBeNull()
  })

  test('inline is a complementary region named by its title', () => {
    render(
      <DetailDrawer open onClose={noop} title="Specimen A1" description="Desc">
        Body
      </DetailDrawer>,
    )
    const drawer = screen.getByRole('complementary', { name: 'Specimen A1' })
    expect(drawer).toHaveAccessibleDescription('Desc')
    expect(drawer).not.toHaveAttribute('aria-modal')
    expect(drawer).toHaveClass('detail-drawer--inline', 'detail-drawer--small')
  })

  test('overlay is a modal dialog with a scrim', () => {
    render(
      <DetailDrawer
        variant="overlay"
        size="large"
        open
        onClose={noop}
        title="T"
      />,
    )
    const dialog = screen.getByRole('dialog', { name: 'T' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveClass('detail-drawer--large')
    expect(document.querySelector('.detail-drawer__scrim')).toBeInTheDocument()
  })

  test.each(['small', 'medium'] as const)('size %s is applied', (size) => {
    render(<DetailDrawer size={size} open onClose={noop} title="T" />)
    expect(screen.getByRole('complementary')).toHaveClass(
      `detail-drawer--${size}`,
    )
  })

  test('Close and Escape ask to close; the scrim does not', () => {
    const onClose = vi.fn()
    render(<DetailDrawer variant="overlay" open onClose={onClose} title="T" />)
    fireEvent.click(document.querySelector('.detail-drawer__scrim')!)
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(2)
  })

  test('Escape leaves an open list inside alone', () => {
    const onClose = vi.fn()
    render(
      <DetailDrawer open onClose={onClose} title="T">
        <button type="button" aria-expanded="true">
          List
        </button>
      </DetailDrawer>,
    )
    fireEvent.keyDown(screen.getByRole('button', { name: 'List' }), {
      key: 'Escape',
    })
    expect(onClose).not.toHaveBeenCalled()
  })

  test('Back shows only when there is somewhere to go back to', () => {
    const onBack = vi.fn()
    const { rerender } = render(
      <DetailDrawer open onClose={noop} title="Detail" />,
    )
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull()
    rerender(
      <DetailDrawer open onClose={noop} onBack={onBack} title="Configure" />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })

  test('focus goes to the title on opening and on a change of view', () => {
    const { rerender } = render(
      <DetailDrawer open onClose={noop} title="Detail" />,
    )
    expect(screen.getByRole('heading', { name: 'Detail' })).toHaveFocus()
    screen.getByRole('button', { name: 'Close' }).focus()
    rerender(<DetailDrawer open onClose={noop} title="Configure" />)
    expect(screen.getByRole('heading', { name: 'Configure' })).toHaveFocus()
  })

  test.each([undefined, 'overlay'] as const)(
    'closing gives focus back to the opener (%s)',
    (variant) => {
      render(<Host variant={variant} />)
      const trigger = open()
      fireEvent.click(screen.getByRole('button', { name: 'Close' }))
      expect(trigger).toHaveFocus()
    },
  )

  test('overlay keeps Tab inside', () => {
    render(
      <DetailDrawer
        variant="overlay"
        open
        onClose={noop}
        title="T"
        actions={<button type="button">Save</button>}
      />,
    )
    const close = screen.getByRole('button', { name: 'Close' })
    const save = screen.getByRole('button', { name: 'Save' })
    save.focus()
    fireEvent.keyDown(save, { key: 'Tab' })
    expect(close).toHaveFocus()
    fireEvent.keyDown(close, { key: 'Tab', shiftKey: true })
    expect(save).toHaveFocus()
  })

  test('the footer is there only with something to show', () => {
    const { rerender } = render(<DetailDrawer open onClose={noop} title="T" />)
    expect(document.querySelector('.detail-drawer__footer')).toBeNull()
    rerender(
      <DetailDrawer open onClose={noop} title="T" metadata="Due by 04/22" />,
    )
    expect(screen.getByText('Due by 04/22')).toBeInTheDocument()
  })

  test('names, heading level, ref and extra props reach the drawer', () => {
    const ref = { current: null as HTMLDivElement | null }
    render(
      <DetailDrawer
        open
        onClose={noop}
        onBack={noop}
        title="T"
        headingLevel={3}
        backLabel="Back to method"
        closeLabel="Close method"
        className="mine"
        data-testid="x"
        ref={ref}
      />,
    )
    expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Back to method' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Close method' }),
    ).toBeInTheDocument()
    expect(ref.current).toBe(screen.getByTestId('x'))
    expect(ref.current).toHaveClass('mine')
  })
})
