import { useId, useState, type ComponentProps } from 'react'
import { Icon } from '@/components/Icon'
import {
  getToolbarActions,
  type ToolbarActionItem,
  type ToolbarTestState,
} from './toolbarActions'
import './Toolbar.css'

export type ToolbarProps = ComponentProps<'div'> & {
  testState?: ToolbarTestState
  /** Controls whether only the handle strip shows. */
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  /** Left of Start and Stop. Defaults to the machine actions for `testState`. */
  leadingActions?: ToolbarActionItem[]
  /** Right of Start and Stop. Defaults as above. */
  trailingActions?: ToolbarActionItem[]
  onAction?: (id: string) => void
  onStart?: () => void
  onStop?: () => void
}

export function Toolbar({
  testState = 'idle',
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  leadingActions,
  trailingActions,
  onAction,
  onStart,
  onStop,
  className,
  ...props
}: ToolbarProps) {
  const [collapsedState, setCollapsedState] = useState(defaultCollapsed)
  const collapsed = collapsedProp ?? collapsedState
  const bodyId = useId()
  const defaults = getToolbarActions(testState)

  function toggle() {
    setCollapsedState(!collapsed)
    onCollapsedChange?.(!collapsed)
  }

  const classes = ['toolbar', collapsed && 'toolbar--collapsed', className]
    .filter(Boolean)
    .join(' ')

  const actions = (items: ToolbarActionItem[]) =>
    items.map(({ id, label, icon, disabled }) => (
      <button
        key={id}
        type="button"
        className="toolbar__action"
        disabled={disabled}
        onClick={() => onAction?.(id)}
      >
        <span className="toolbar__action-icon" aria-hidden="true">
          <img
            src={icon.src}
            alt=""
            style={{ left: icon.left ?? 0, top: icon.top ?? 0 }}
          />
        </span>
        <span className="toolbar__action-label text-label-label-small-regular">
          {label}
        </span>
      </button>
    ))

  return (
    <div
      role="group"
      aria-label="Machine controls"
      {...props}
      className={classes}
    >
      <button
        type="button"
        className="toolbar__toggle"
        aria-label={collapsed ? 'Show toolbar' : 'Hide toolbar'}
        aria-expanded={!collapsed}
        aria-controls={bodyId}
        onClick={toggle}
      >
        <Icon
          name={collapsed ? 'arrows/chevron-up' : 'arrows/chevron-down'}
          size="large"
        />
      </button>
      <div id={bodyId} className="toolbar__body" hidden={collapsed}>
        <div className="toolbar__group toolbar__group--leading">
          {actions(leadingActions ?? defaults.leading)}
        </div>
        <div className="toolbar__controls">
          <button
            type="button"
            className="toolbar__control toolbar__control--start text-heading-h1"
            disabled={testState !== 'ready'}
            onClick={onStart}
          >
            <Icon name="media/caret-right" size="large" />
            <span className="toolbar__control-label">Start</span>
          </button>
          <button
            type="button"
            className="toolbar__control toolbar__control--stop text-heading-h1"
            disabled={testState !== 'running'}
            onClick={onStop}
          >
            <Icon name="misc/ban" size="large" />
            <span className="toolbar__control-label">Stop</span>
          </button>
        </div>
        <div className="toolbar__group">
          {actions(trailingActions ?? defaults.trailing)}
        </div>
      </div>
    </div>
  )
}
