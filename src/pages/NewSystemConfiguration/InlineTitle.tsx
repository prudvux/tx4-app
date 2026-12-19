import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { InputText } from '@/components/InputText'

export type InlineTitleProps = {
  value: string
  onChange: (value: string) => void
}

/** The page title, renamed in place: pencil, then confirm or cancel. */
export function InlineTitle({ value, onChange }: InlineTitleProps) {
  // `null` while the title is only being shown.
  const [draft, setDraft] = useState<string | null>(null)
  const editing = draft !== null
  const inputRef = useRef<HTMLInputElement>(null)
  const editRef = useRef<HTMLButtonElement>(null)
  const wasEditing = useRef(false)

  // Into the field when it opens, and back to the pencil when it closes.
  useEffect(() => {
    if (editing) inputRef.current?.select()
    else if (wasEditing.current) editRef.current?.focus()
    wasEditing.current = editing
  }, [editing])

  if (draft === null) {
    return (
      <div className="inline-title">
        <h1 className="inline-title__text text-heading-h1" title={value}>
          {value}
        </h1>
        <Button
          ref={editRef}
          severity="tertiary"
          size="medium"
          iconOnly
          icon={<Icon name="design/pencil" />}
          aria-label="Edit title"
          onClick={() => setDraft(value)}
        />
      </div>
    )
  }

  const name = draft.trim()
  const confirm = (event: FormEvent) => {
    event.preventDefault()
    if (!name) return
    onChange(name)
    setDraft(null)
  }

  return (
    <form className="inline-title" onSubmit={confirm}>
      <h1 className="inline-title__hidden">{value}</h1>
      <InputText
        ref={inputRef}
        className="inline-title__field"
        size="large"
        aria-label="Configuration title"
        value={draft}
        error={!name && 'Enter a title'}
        autoFocus
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setDraft(null)
        }}
      />
      <Button
        type="submit"
        severity="primary"
        size="medium"
        iconOnly
        icon={<Icon name="misc/check" />}
        aria-label="Confirm title"
        disabled={!name}
      />
      <Button
        severity="secondary"
        size="medium"
        iconOnly
        icon={<Icon name="math/times" />}
        aria-label="Cancel editing"
        onClick={() => setDraft(null)}
      />
    </form>
  )
}
