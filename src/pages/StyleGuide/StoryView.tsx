import { useState } from 'react'
import { Button } from '@/components/Button'
import { InputText } from '@/components/InputText'
import { Select } from '@/components/Select'
import { Tag } from '@/components/Tag'
import { Toggle } from '@/components/Toggle'
import { initialArgs, type Args, type Control, type Story } from './story'

function ControlInput({
  name,
  control,
  value,
  onChange,
}: {
  name: string
  control: Control
  value: string | boolean
  onChange: (value: string | boolean) => void
}) {
  if (control.type === 'boolean') {
    return (
      <Toggle
        label={name}
        checked={value === true}
        onChange={(event) => onChange(event.target.checked)}
      />
    )
  }
  if (control.type === 'select') {
    return (
      <Select
        label={name}
        options={control.options.map((option) => ({
          value: option,
          label: option,
        }))}
        value={String(value)}
        onValueChange={onChange}
      />
    )
  }
  return (
    <InputText
      label={name}
      value={String(value)}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}

const surfaces = [
  { value: 'workspace', label: 'White' },
  { value: 'canvas', label: 'Grey' },
]

const widths = [
  { value: '160px', label: '160px' },
  { value: '240px', label: '240px' },
  { value: '480px', label: '480px' },
  { value: '100%', label: 'Full' },
]

export function StoryView({ story }: { story: Story }) {
  const [args, setArgs] = useState<Args>(() => initialArgs(story))
  const [events, setEvents] = useState<{ id: number; text: string }[]>([])
  const [surface, setSurface] = useState('workspace')
  const [width, setWidth] = useState(story.wide ? '100%' : '240px')
  const [run, setRun] = useState(0)
  const [copied, setCopied] = useState('')
  const code = story.code(args)

  const log = (text: string) =>
    setEvents((list) =>
      [{ id: (list[0]?.id ?? 0) + 1, text }, ...list].slice(0, 8),
    )

  return (
    <>
      <p className="sg-lead">{story.description}</p>

      <section className="sg-panel sg-playground" aria-label="Playground">
        <div className="sg-stage">
          <div className="sg-toolbar">
            <Select
              className="sg-toolbar__field"
              aria-label="Background"
              options={surfaces}
              value={surface}
              onValueChange={setSurface}
            />
            <Select
              className="sg-toolbar__field"
              aria-label="Width"
              options={widths}
              value={width}
              onValueChange={setWidth}
            />
            <Button
              className="sg-toolbar__end"
              severity="secondary"
              onClick={() => {
                setArgs(initialArgs(story))
                setEvents([])
                setRun(run + 1)
              }}
            >
              Reset
            </Button>
          </div>
          <div className={`sg-canvas sg-canvas--${surface}`}>
            <div key={run} style={{ width, maxWidth: '100%' }}>
              {story.render(args, log)}
            </div>
          </div>
        </div>
        <div className="sg-controls" role="group" aria-label="Controls">
          <h2 className="sg-panel__title">Controls</h2>
          {Object.entries(story.controls).map(([name, control]) => (
            <ControlInput
              key={name}
              name={name}
              control={control}
              value={args[name]}
              onChange={(value) => setArgs({ ...args, [name]: value })}
            />
          ))}
        </div>
      </section>

      <section className="sg-panel">
        <div className="sg-panel__header">
          <h2 className="sg-panel__title">Code</h2>
          <Button
            severity="tertiary"
            onClick={() =>
              navigator.clipboard?.writeText(code).then(() => setCopied(code))
            }
          >
            {copied === code ? 'Copied' : 'Copy'}
          </Button>
        </div>
        <pre className="sg-code">{code}</pre>
      </section>

      <section className="sg-panel">
        <div className="sg-panel__header">
          <h2 className="sg-panel__title">Actions</h2>
        </div>
        <ol className="sg-code sg-log" aria-label="Actions">
          {events.length === 0 && <li>Interact with the preview.</li>}
          {events.map((event) => (
            <li key={event.id}>{event.text}</li>
          ))}
        </ol>
      </section>

      <section className="sg-panel">
        <div className="sg-panel__header">
          <h2 className="sg-panel__title">All states</h2>
          <span className="sg-value">
            Hover and focus the examples to see those states.
          </span>
        </div>
        <div
          className={`sg-examples sg-canvas--${surface} ${story.wide ? 'sg-examples--wide' : ''}`}
        >
          {story.examples.map((example) => (
            <figure key={example.name}>
              <figcaption>
                <Tag color="neutral">{example.name}</Tag>
              </figcaption>
              {story.render(example.args, log)}
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}
