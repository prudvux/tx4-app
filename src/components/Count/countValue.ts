export type CountTone = 'light' | 'dark'

export function clamp(value: number) {
  return Math.min(
    100,
    Math.max(0, Math.round(Number.isFinite(value) ? value : 0)),
  )
}

/** 0%, 01% … 09%, 10% … 100%, as in the design. */
export function formatCount(value: number) {
  const n = clamp(value)
  return `${n > 0 && n < 10 ? '0' : ''}${n}%`
}

export function toneFor(value: number): CountTone {
  const n = clamp(value)
  return n <= 25 || n >= 91 ? 'light' : 'dark'
}
