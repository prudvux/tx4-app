import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from 'react'
import * as THREE from 'three'
import { Button } from '@/components/Button'
import { createFader } from './fade'
import { createKit, type MachinePart } from './kit'
import { createStudio } from './studio'
import './PartViewer.css'

const views = {
  front: { label: 'Front', theta: 0, phi: Math.PI / 2 },
  iso: { label: '3/4', theta: 0.6, phi: 1.35 },
  side: { label: 'Side', theta: Math.PI / 2, phi: 1.5 },
}

export type PartView = keyof typeof views

export type PartViewerProps = Omit<
  ComponentProps<'figure'>,
  'children' | 'part'
> & {
  part: MachinePart
  /** Camera angle to start from. */
  view?: PartView
  /** Show the view and zoom buttons. */
  controls?: boolean
  /** Show the part's name and description under the view. */
  caption?: boolean
  /**
   * Content pinned to points of the model, matched by `id` to the
   * `anchors` the part's build leaves in `kit.group.userData`.
   */
  markers?: { id: string; content: ReactNode }[]
  /**
   * Meshes are named by `userData.part`. `frame` zooms to those parts, and
   * `solid` fades every part not in it. `null` shows the whole model as built.
   */
  focus?: { frame: string[] | null; solid: string[] | null }
  /** A part of the model was clicked, or `null` for the space around it. */
  onPick?: (part: string | null) => void
  /** Pixels at the foot of the view to keep the model clear of, for overlays. */
  footroom?: number
  /** Extra content under the view. */
  footer?: ReactNode
}

type Camera = {
  look: (view: PartView) => void
  zoom: (factor: number) => void
  focus: (frame: string[] | null, solid: string[] | null) => void
}

// How long the camera takes to move to a part, in milliseconds.
const travelTime = 900

// Slow to start and to stop.
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

const keys: Record<string, [number, number]> = {
  ArrowLeft: [0.15, 0],
  ArrowRight: [-0.15, 0],
  ArrowUp: [0, 0.1],
  ArrowDown: [0, -0.1],
}

/** One machine part in 3D, with its name and description. */
export function PartViewer({
  part,
  view = 'iso',
  controls = true,
  caption = true,
  markers = [],
  focus,
  onPick,
  footroom = 0,
  footer,
  className,
  ...props
}: PartViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cameraRef = useRef<Camera>(null)
  const markersRef = useRef<HTMLDivElement>(null)
  // Where the user left the camera, so that rebuilding the model keeps it.
  const angleRef = useRef<{ view: PartView; theta: number; phi: number }>(null)
  const [failed, setFailed] = useState(false)
  const pickRef = useRef(onPick)
  useEffect(() => {
    pickRef.current = onPick
  }, [onPick])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
      })
    } catch {
      setFailed(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap

    const kit = createKit()
    part.context?.forEach((other) => other.build(kit))
    part.build(kit)
    const bounds = new THREE.Box3().setFromObject(kit.group)
    const size = bounds.getSize(new THREE.Vector3())
    const target = bounds.getCenter(new THREE.Vector3())
    // Framing one part keeps some of its surroundings in sight.
    let padding = 1.15
    let closest = 0
    const studio = createStudio(renderer)
    studio.scene.add(kit.group)
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 200)
    const kept = angleRef.current
    const angle =
      kept?.view === view
        ? kept
        : { view, theta: views[view].theta, phi: views[view].phi }
    angleRef.current = angle
    let scale = 1
    // Where the camera is looking and from how far, as last drawn.
    const aim = target.clone()
    let distance = 0
    // Set while the camera is on its way: where it left from, and how far along.
    let travel: {
      aim: THREE.Vector3
      distance: number
      progress: number
    } | null = null
    let frameRequest = 0

    const render = () => {
      // Far enough for both the height and the width, whichever needs more.
      const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      // Fitted into what is above the footroom, and drawn centred there.
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      let free = 1
      if (footroom && height > footroom) {
        free = (height - footroom) / height
        camera.setViewOffset(width, height, 0, footroom / 2, width, height)
      }
      const fit = Math.max(
        size.y / (2 * tan * free),
        Math.max(size.x, size.z) / (2 * tan * camera.aspect),
      )
      const goal = Math.max(fit * padding + size.z / 2, closest)
      if (travel) {
        // By ratio, so that the zoom feels even from near to far.
        distance =
          travel.distance * Math.pow(goal / travel.distance, travel.progress)
        aim.lerpVectors(travel.aim, target, travel.progress)
      } else {
        distance = goal
        aim.copy(target)
      }
      const radius = distance * scale
      const flat = Math.sin(angle.phi) * radius
      camera.position.set(
        aim.x + flat * Math.sin(angle.theta),
        aim.y + Math.cos(angle.phi) * radius,
        aim.z + flat * Math.cos(angle.theta),
      )
      camera.lookAt(aim)
      renderer.render(studio.scene, camera)
      placeMarkers()
    }
    const anchors: Record<string, THREE.Vector3> =
      kit.group.userData.anchors ?? {}
    const placeMarkers = () => {
      for (const element of markersRef.current?.querySelectorAll<HTMLElement>(
        '[data-marker]',
      ) ?? []) {
        const anchor = anchors[element.dataset.marker ?? '']
        if (!anchor) continue
        const { x, y } = anchor.clone().project(camera)
        element.style.left = `${((x + 1) / 2) * canvas.clientWidth}px`
        element.style.top = `${((1 - y) / 2) * canvas.clientHeight}px`
      }
    }
    const zoom = (factor: number) => {
      scale = THREE.MathUtils.clamp(scale * factor, 0.3, 2.5)
      render()
    }
    const rotate = (dx: number, dy: number) => {
      angle.theta -= dx
      angle.phi = THREE.MathUtils.clamp(angle.phi - dy, 0.35, 1.75)
      render()
    }
    const meshes = kit.group.children as THREE.Mesh[]
    const fader = createFader(meshes)
    let solidParts: string[] | null = null
    // The first framing of a model is where it starts, not somewhere to go.
    let placed = false
    const focusOn = (frame: string[] | null, solid: string[] | null) => {
      cancelAnimationFrame(frameRequest)
      const from = { aim: aim.clone(), distance: distance * scale }
      solidParts = solid
      fader.aim((id) => !!solid && !solid.includes(id ?? ''))
      const box = new THREE.Box3()
      for (const mesh of meshes) {
        if (frame?.includes(mesh.userData.part)) box.expandByObject(mesh)
      }
      const framed = !box.isEmpty()
      const shown = framed ? box : bounds
      shown.getSize(size)
      shown.getCenter(target)
      padding = framed ? 1.5 : 1.15
      closest = framed ? 5 : 0
      scale = 1

      const still =
        !placed ||
        !from.distance ||
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      placed = true
      if (still) {
        travel = null
        fader.step(1)
        render()
        return
      }
      travel = { ...from, progress: 0 }
      let start: number | undefined
      const move = (now: number) => {
        start ??= now
        const t = Math.min((now - start) / travelTime, 1)
        travel!.progress = ease(t)
        fader.step(travel!.progress)
        render()
        if (t < 1) frameRequest = requestAnimationFrame(move)
        else travel = null
      }
      frameRequest = requestAnimationFrame(move)
    }
    const raycaster = new THREE.Raycaster()
    const pick = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      raycaster.setFromCamera(
        new THREE.Vector2(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          1 - ((e.clientY - rect.top) / rect.height) * 2,
        ),
        camera,
      )
      // Look through panes of glass.
      const hits = raycaster
        .intersectObjects(meshes)
        .map((hit) => hit.object as THREE.Mesh)
        .filter((mesh) => {
          const material = mesh.userData.material as THREE.Material
          return mesh.userData.part && !(material.opacity < 0.5)
        })
      // What is in focus stays clickable behind faded parts.
      const inFocus = hits.find((mesh) =>
        solidParts?.includes(mesh.userData.part),
      )
      return ((inFocus ?? hits[0])?.userData.part as string) ?? null
    }
    let travelled = 0

    cameraRef.current = {
      focus: focusOn,
      zoom,
      look: (next) => {
        angle.theta = views[next].theta
        angle.phi = views[next].phi
        render()
      },
    }

    const resize = () => {
      const { clientWidth, clientHeight } = canvas
      if (!clientWidth || !clientHeight) return
      renderer.setSize(clientWidth, clientHeight, false)
      camera.aspect = clientWidth / clientHeight
      camera.updateProjectionMatrix()
      render()
    }
    const watcher = new ResizeObserver(resize)
    watcher.observe(canvas)
    resize()

    const pointers = new Map<number, [number, number]>()
    let pinch = 0
    const onDown = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId)
      travelled = pointers.size ? Infinity : 0
      pointers.set(e.pointerId, [e.clientX, e.clientY])
      pinch = 0
    }
    const onMove = (e: PointerEvent) => {
      const previous = pointers.get(e.pointerId)
      if (!previous) {
        if (pickRef.current) canvas.style.cursor = pick(e) ? 'pointer' : 'grab'
        return
      }
      travelled +=
        Math.abs(e.clientX - previous[0]) + Math.abs(e.clientY - previous[1])
      pointers.set(e.pointerId, [e.clientX, e.clientY])
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()]
        const distance = Math.hypot(a[0] - b[0], a[1] - b[1])
        if (pinch) zoom(pinch / distance)
        pinch = distance
      } else {
        rotate(
          (e.clientX - previous[0]) * 0.007,
          (e.clientY - previous[1]) * 0.005,
        )
      }
    }
    const onCancel = (e: PointerEvent) => pointers.delete(e.pointerId)
    const onUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId)
      // A press that hardly moved is a click rather than a rotation.
      if (!pointers.size && travelled < 6) pickRef.current?.(pick(e))
    }
    const onWheel = (e: WheelEvent) => {
      // Only once the view has focus, so that the page still scrolls past it.
      if (document.activeElement !== canvas) return
      e.preventDefault()
      zoom(Math.exp(e.deltaY * 0.001))
    }
    const onKey = (e: KeyboardEvent) => {
      const turn = keys[e.key]
      if (turn) rotate(...turn)
      else if (e.key === '+' || e.key === '=') zoom(0.85)
      else if (e.key === '-') zoom(1.18)
      else return
      e.preventDefault()
    }
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onCancel)
    canvas.addEventListener('wheel', onWheel, { passive: false })
    canvas.addEventListener('keydown', onKey)

    return () => {
      watcher.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onCancel)
      canvas.removeEventListener('wheel', onWheel)
      canvas.removeEventListener('keydown', onKey)
      cameraRef.current = null
      cancelAnimationFrame(frameRequest)
      fader.dispose()
      kit.dispose()
      studio.dispose()
      renderer.dispose()
    }
  }, [part, view, footroom])

  // After the effect above, so that a rebuilt model is focused again.
  const focusKey = JSON.stringify(focus ?? null)
  useEffect(() => {
    const next = JSON.parse(focusKey) as PartViewerProps['focus'] | null
    cameraRef.current?.focus(next?.frame ?? null, next?.solid ?? null)
  }, [part, view, footroom, focusKey])

  return (
    <figure
      {...props}
      className={['part-viewer', className].filter(Boolean).join(' ')}
    >
      <div className="part-viewer__stage">
        {failed ? (
          <p className="part-viewer__error" role="alert">
            The 3D view could not start. It needs WebGL.
          </p>
        ) : (
          <canvas
            ref={canvasRef}
            className="part-viewer__canvas"
            tabIndex={0}
            role="img"
            aria-label={`3D view: ${part.name}. Drag or use arrow keys to rotate, plus and minus to zoom.`}
          />
        )}
        <div
          ref={markersRef}
          className={`part-viewer__markers${failed ? ' part-viewer__markers--static' : ''}`}
        >
          {markers.map((marker) => (
            <div
              key={marker.id}
              className="part-viewer__marker"
              data-marker={marker.id}
            >
              {marker.content}
            </div>
          ))}
        </div>
      </div>
      {footer}
      {!failed && controls && (
        <div
          className="part-viewer__controls"
          role="toolbar"
          aria-label="View controls"
        >
          {(Object.keys(views) as PartView[]).map((key) => (
            <Button
              key={key}
              severity="tertiary"
              onClick={() => cameraRef.current?.look(key)}
            >
              {views[key].label}
            </Button>
          ))}
          <Button
            severity="tertiary"
            aria-label="Zoom in"
            onClick={() => cameraRef.current?.zoom(0.8)}
          >
            +
          </Button>
          <Button
            severity="tertiary"
            aria-label="Zoom out"
            onClick={() => cameraRef.current?.zoom(1.25)}
          >
            −
          </Button>
        </div>
      )}
      {caption && (
        <figcaption className="part-viewer__caption">
          <strong>{part.name}</strong>
          <span>{part.description}</span>
        </figcaption>
      )}
    </figure>
  )
}
