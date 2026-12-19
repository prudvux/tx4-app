import * as THREE from 'three'
import { expect } from 'vitest'
import { createKit, X, Y, type MachinePart } from '@/components/PartViewer'

/** Checks a part's model lies inside its `[x1, y1, x2, y2]` drawing rectangle. */
export function expectModelInside(
  part: MachinePart,
  [x1, y1, x2, y2]: [number, number, number, number],
) {
  const slack = 0.001 // floating-point rounding
  const kit = createKit()
  part.build(kit)
  const { min, max } = new THREE.Box3().setFromObject(kit.group)
  expect(min.x).toBeGreaterThanOrEqual(X(x1) - slack)
  expect(max.x).toBeLessThanOrEqual(X(x2) + slack)
  expect(min.y).toBeGreaterThanOrEqual(Y(y2) - slack)
  expect(max.y).toBeLessThanOrEqual(Y(y1) + slack)
  kit.dispose()
}
