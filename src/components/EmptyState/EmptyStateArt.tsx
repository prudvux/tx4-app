import { useEffect, useRef } from 'react'
import type { EmptyStateType } from './EmptyState'
import loadingWindow from './assets/loading-window.png'
import loadingDots from './assets/loading-dots.mp4'
import zeroVideo from './assets/zero.mp4'
import emptyVideo from './assets/empty.mp4'
import errorVideo from './assets/error.mp4'

/**
 * The pictures drawn in Figma. Each sits in a 500 x 360 box and is placed there
 * with percentages, so it scales with the box (361 x 260 for the card size).
 * Loading is a still window and clock with a short video of three dots laid over
 * the screen; the others are one looping video. All are decorative.
 */
export function EmptyStateArt({ type }: { type: EmptyStateType }) {
  const ref = useRef<HTMLDivElement>(null)

  // Respect "reduce motion": show the first frame and do not play.
  useEffect(() => {
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    ref.current?.querySelectorAll('video').forEach((video) => video.pause())
  }, [type])

  return (
    <div
      ref={ref}
      className={`empty-state__art empty-state__art--${type}`}
      aria-hidden="true"
    >
      {type === 'loading' && (
        <>
          <div className="empty-state__art-still">
            <img src={loadingWindow} alt="" />
          </div>
          <div className="empty-state__art-dots">
            <video src={loadingDots} autoPlay loop muted playsInline />
          </div>
        </>
      )}
      {type === 'zero' && (
        <video src={zeroVideo} autoPlay loop muted playsInline />
      )}
      {type === 'empty' && (
        <video src={emptyVideo} autoPlay loop muted playsInline />
      )}
      {type === 'error' && (
        <video src={errorVideo} autoPlay loop muted playsInline />
      )}
    </div>
  )
}
