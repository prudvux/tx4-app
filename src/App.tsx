import { lazy, Suspense, useSyncExternalStore } from 'react'
import { ConfigureTestScreen } from '@/pages/ConfigureTest'
import { MachineOverviewScreen } from '@/pages/MachineOverview'
import { NewSystemConfigurationScreen } from '@/pages/NewSystemConfiguration'
import { StartScreen } from '@/pages/StartScreen'
import { SystemConfigurationsScreen } from '@/pages/SystemConfigurations'

// Loaded on demand, so its icon and token data stay out of the app bundle.
const StyleGuidePage = lazy(() => import('@/pages/StyleGuide/StyleGuidePage'))

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const route = /^#\/design-system(?:\/([\w-]+))?/.exec(hash)
  if (route) {
    return (
      <Suspense>
        <StyleGuidePage section={route[1] ?? ''} />
      </Suspense>
    )
  }
  if (hash === '#/test-series/tensile') {
    return <MachineOverviewScreen />
  }
  if (hash === '#/test-series/tensile/configure') {
    return <ConfigureTestScreen />
  }
  if (hash === '#/system-configurations/new') {
    return <NewSystemConfigurationScreen />
  }
  return hash === '#/system-configurations' ? (
    <SystemConfigurationsScreen />
  ) : (
    <StartScreen />
  )
}
