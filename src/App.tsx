import { lazy, Suspense, useSyncExternalStore } from 'react'
import { StartScreen } from '@/pages/StartScreen'

// Loaded on demand, so its icon and token data stay out of the app bundle.
const StyleGuidePage = lazy(() => import('@/pages/StyleGuide/StyleGuidePage'))

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const route = /^#\/design-system(?:\/([\w-]+))?/.exec(hash)
  return route ? (
    <Suspense>
      <StyleGuidePage section={route[1] ?? ''} />
    </Suspense>
  ) : (
    <StartScreen />
  )
}
