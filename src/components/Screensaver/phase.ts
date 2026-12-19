export type ScreensaverPhase = 'elastic' | 'yielding' | 'breaking' | 'fractured'

/** Elastic to 25, yielding to 60, breaking to 90, then fractured. */
export function phaseFor(value: number): ScreensaverPhase {
  const n = Number.isFinite(value) ? value : 0
  if (n <= 25) return 'elastic'
  if (n <= 60) return 'yielding'
  if (n <= 90) return 'breaking'
  return 'fractured'
}
