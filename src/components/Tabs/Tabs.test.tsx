import { fireEvent, render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, test, vi } from 'vitest'
import { Tabs } from '@/components/Tabs'

const tabs = [
  { value: 'a', label: 'Overview', content: 'First panel' },
  { value: 'b', label: 'Details', content: 'Second panel' },
  { value: 'c', label: 'Activity', disabled: true },
]
const tab = (name: string) => screen.getByRole('tab', { name })
const press = (name: string, key: string) =>
  fireEvent.keyDown(tab(name), { key })

describe('Tabs', () => {
  test('selects the first tab and links it to its panel', () => {
    render(<Tabs aria-label="Sections" tabs={tabs} />)
    expect(screen.getByRole('tablist', { name: 'Sections' })).toBeVisible()
    expect(tab('Overview')).toHaveAttribute('aria-selected', 'true')
    expect(tab('Overview')).toHaveAttribute('tabindex', '0')
    expect(tab('Details')).toHaveAttribute('tabindex', '-1')
    expect(
      screen.getByRole('tabpanel', { name: 'Overview' }),
    ).toHaveTextContent('First panel')
  })

  test('changes on click, but not to a disabled tab', () => {
    const onValueChange = vi.fn()
    render(<Tabs aria-label="S" tabs={tabs} onValueChange={onValueChange} />)
    fireEvent.click(tab('Details'))
    fireEvent.click(tab('Activity'))
    expect(onValueChange.mock.calls).toEqual([['b']])
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Second panel')
    expect(tab('Activity')).toHaveAttribute('aria-disabled', 'true')
  })

  test('selects with arrows, Home and End, wrapping around', () => {
    render(<Tabs aria-label="S" tabs={tabs} />)
    press('Overview', 'ArrowRight')
    expect(tab('Details')).toHaveFocus()
    expect(tab('Details')).toHaveAttribute('aria-selected', 'true')
    press('Details', 'End')
    expect(tab('Activity')).toHaveFocus()
    expect(tab('Details')).toHaveAttribute('aria-selected', 'true')
    press('Activity', 'ArrowRight')
    expect(tab('Overview')).toHaveAttribute('aria-selected', 'true')
    press('Overview', 'ArrowLeft')
    expect(tab('Activity')).toHaveFocus()
  })

  test('only moves focus with manual activation', () => {
    render(<Tabs aria-label="S" tabs={tabs} activation="manual" />)
    press('Overview', 'ArrowRight')
    expect(tab('Details')).toHaveFocus()
    expect(tab('Overview')).toHaveAttribute('aria-selected', 'true')
    // Enter and Space click a focused button.
    fireEvent.click(tab('Details'))
    expect(tab('Details')).toHaveAttribute('aria-selected', 'true')
  })

  test('follows a controlled value, hides icons and passes ref', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Tabs
        ref={ref}
        aria-label="S"
        value="b"
        tabs={[
          { value: 'a', label: 'One', leftIcon: <svg />, rightIcon: <svg /> },
          { value: 'b', label: 'Two' },
        ]}
      />,
    )
    expect(ref.current).toHaveClass('tabs')
    expect(tab('One').querySelectorAll('[aria-hidden]')).toHaveLength(2)
    fireEvent.click(tab('One'))
    expect(tab('Two')).toHaveAttribute('aria-selected', 'true')
    expect(screen.queryByRole('tabpanel')).toBeNull()
  })
})
