import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { newConfigurationTitle } from './configurationTitle'
import { NewSystemConfigurationScreen } from './NewSystemConfigurationScreen'

const today = newConfigurationTitle(new Date())

const heading = () => screen.getByRole('heading', { level: 1 })
const field = () => screen.getByRole('textbox', { name: 'Configuration title' })
const press = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }))

describe('newConfigurationTitle', () => {
  it('names the machine and the date, and numbers a taken name', () => {
    const date = new Date(2026, 10, 8)
    const base = 'System Configuration_Z010_2026-11-08'
    expect(newConfigurationTitle(date)).toBe(base)
    expect(newConfigurationTitle(date, [base])).toBe(`${base}_2`)
    expect(newConfigurationTitle(date, [base, `${base}_2`])).toBe(`${base}_3`)
  })
})

describe('NewSystemConfigurationScreen', () => {
  it('starts with a generated title', () => {
    render(<NewSystemConfigurationScreen />)
    expect(heading().textContent).toBe(today)
  })

  it('renames on confirm and returns focus to the edit button', () => {
    render(<NewSystemConfigurationScreen />)
    press('Edit title')
    expect(document.activeElement).toBe(field())
    fireEvent.change(field(), { target: { value: '  Tensile setup ' } })
    press('Confirm title')
    expect(heading().textContent).toBe('Tensile setup')
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Edit title' }),
    )
  })

  it('keeps the old title on cancel and on Escape', () => {
    render(<NewSystemConfigurationScreen />)
    press('Edit title')
    fireEvent.change(field(), { target: { value: 'Other' } })
    press('Cancel editing')
    expect(heading().textContent).toBe(today)

    press('Edit title')
    fireEvent.change(field(), { target: { value: 'Other' } })
    fireEvent.keyDown(field(), { key: 'Escape' })
    expect(heading().textContent).toBe(today)
  })

  it('does not accept an empty title', () => {
    render(<NewSystemConfigurationScreen />)
    press('Edit title')
    fireEvent.change(field(), { target: { value: '   ' } })
    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: 'Confirm title' })
        .disabled,
    ).toBe(true)
    expect(screen.getByText('Enter a title')).toBeTruthy()
  })

  it('enables Save once a parameter is changed', () => {
    render(<NewSystemConfigurationScreen />)
    const save = screen.getByRole<HTMLButtonElement>('button', { name: 'Save' })
    expect(save.disabled).toBe(true)
    fireEvent.change(screen.getByRole('textbox', { name: 'Tool Spacing' }), {
      target: { value: '120' },
    })
    expect(save.disabled).toBe(false)
    fireEvent.click(save)
    expect(save.disabled).toBe(true)
  })

  it('zooms the machine to the part a parameter is about', () => {
    render(<NewSystemConfigurationScreen />)
    const pressed = (name: string) =>
      screen.getByRole('button', { name }).getAttribute('aria-pressed')
    fireEvent.focus(screen.getByRole('textbox', { name: 'Tool Spacing' }))
    expect(pressed('Focus Machine')).toBe('true')
    expect(pressed('Upper grip')).toBe('true')
    expect(pressed('Lower grip')).toBe('true')

    fireEvent.focus(screen.getByRole('textbox', { name: 'Lower soft end' }))
    expect(pressed('Crosshead')).toBe('true')
    expect(pressed('Upper grip')).toBe('false')

    press('Full Machine')
    expect(pressed('Full Machine')).toBe('true')
    expect(pressed('Crosshead')).toBe('false')
  })

  it('opens a drawer for a picked part and for the settings', () => {
    render(<NewSystemConfigurationScreen />)
    const drawer = (name: string) =>
      screen.queryByRole('complementary', { name })

    press('Crosshead')
    expect(drawer('Crosshead')).toBeTruthy()
    press('Configuration settings')
    expect(drawer('Periphery Setup')).toBeTruthy()
    expect(drawer('Crosshead')).toBeNull()
    press('Close')
    expect(drawer('Periphery Setup')).toBeNull()

    press('Crosshead')
    fireEvent.focus(screen.getByRole('textbox', { name: 'Tool Spacing' }))
    expect(drawer('Crosshead')).toBeNull()
  })
})
