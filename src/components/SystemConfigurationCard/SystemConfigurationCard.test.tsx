import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { SystemConfigurationCard } from './SystemConfigurationCard'
import { framing, renderThumbnail } from './thumbnail'

// jsdom has no WebGL, so the drawing itself is replaced.
vi.mock('./thumbnail', async (original) => ({
  ...(await original<typeof import('./thumbnail')>()),
  renderThumbnail: vi.fn(),
}))

const card = {
  title: 'Standard setup',
  date: '27 Nov 2026, 14:27',
  author: 'Rene Steiger',
  fmax: '5 kN',
  calibratedRange: '1-10kN',
}

const thumbnail = () => screen.getByRole('img', { name: /Testing machine/ })

describe('SystemConfigurationCard', () => {
  beforeEach(() => {
    vi.mocked(renderThumbnail).mockReset()
    vi.mocked(renderThumbnail).mockReturnValue({
      backdrop: 'data:,all',
      highlight: 'data:,part',
    })
  })

  it('shows the details of the configuration', () => {
    render(<SystemConfigurationCard {...card} />)
    for (const text of Object.values(card))
      expect(screen.getByText(text)).toBeVisible()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('zooms in on the test area, or on the fitted extensometer', async () => {
    const { rerender } = render(<SystemConfigurationCard {...card} />)
    expect(thumbnail()).toHaveAccessibleName(/test area/)
    await waitFor(() =>
      expect(thumbnail().querySelectorAll('img')).toHaveLength(2),
    )
    expect(renderThumbnail).toHaveBeenLastCalledWith(
      expect.objectContaining({ highlight: 'testArea' }),
    )

    rerender(<SystemConfigurationCard {...card} extensometer="videoXtens" />)
    expect(thumbnail()).toHaveAccessibleName(/videoXtens/)
    await waitFor(() =>
      expect(renderThumbnail).toHaveBeenLastCalledWith(
        expect.objectContaining({
          extensometer: 'videoXtens',
          highlight: 'videoXtens',
        }),
      ),
    )
  })

  it('can zoom in on any part', () => {
    render(<SystemConfigurationCard {...card} highlight="loadCell" />)
    expect(thumbnail()).toHaveAccessibleName(/load cell/)
  })

  it('says so when 3D cannot be drawn', async () => {
    vi.mocked(renderThumbnail).mockReturnValue(null)
    render(<SystemConfigurationCard {...card} />)
    expect(await screen.findByText('No 3D preview')).toBeVisible()
  })

  it('opens and shows more actions independently', () => {
    const onOpen = vi.fn()
    const onMore = vi.fn()
    render(
      <SystemConfigurationCard {...card} onOpen={onOpen} onMore={onMore} />,
    )
    fireEvent.click(
      screen.getByRole('button', { name: 'More actions for Standard setup' }),
    )
    expect(onMore).toHaveBeenCalledOnce()
    expect(onOpen).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Open Standard setup' }))
    expect(onOpen).toHaveBeenCalledOnce()
  })

  it('keeps only the highlighted part in colour', () => {
    expect(framing('clipOnExtensometer').solid).toEqual(['clipOnExtensometer'])
    expect(framing('loadCell').frame).toEqual(['loadCell', 'upperGrip'])
    expect(framing('testArea').solid).toContain('specimen')
  })
})

it('shows the whole title in a tooltip only when it is cut off', () => {
  render(<SystemConfigurationCard {...card} />)
  const name = screen.getByText(card.title, {
    selector: '.system-card__name',
  })
  const trigger = name.parentElement!

  fireEvent.pointerEnter(trigger)
  expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()

  fireEvent.pointerLeave(trigger)
  Object.defineProperty(name, 'scrollWidth', { value: 500 })
  Object.defineProperty(name, 'clientWidth', { value: 300 })
  fireEvent.pointerEnter(trigger)
  expect(screen.getByRole('tooltip')).toHaveTextContent(card.title)
})
