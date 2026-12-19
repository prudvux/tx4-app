import type { ComponentProps, ReactNode } from 'react'
import './AppShell.css'

export type AppShellProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The `Header`. */
  header: ReactNode
  /**
   * The `SideNavigation`. Leave out for Figma's "No Side Nav": the content
   * body then takes the full width.
   */
  navigation?: ReactNode
  /** Content body. */
  children?: ReactNode
  /** Names the main landmark. */
  contentLabel?: string
}

/**
 * Figma's App shell (Operational Shell): the header on top, then the side
 * navigation and the white content body side by side. The navigation's own
 * width gives the Expanded and Collapsed states.
 */
export function AppShell({
  header,
  navigation,
  children,
  contentLabel,
  className,
  ...props
}: AppShellProps) {
  return (
    <div
      {...props}
      className={[
        'app-shell',
        navigation ? 'app-shell--with-nav' : 'app-shell--no-nav',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {header}
      <div className="app-shell__body">
        {navigation}
        <main className="app-shell__content" aria-label={contentLabel}>
          {children}
        </main>
      </div>
    </div>
  )
}
