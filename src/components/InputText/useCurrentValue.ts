import { useEffect, useState, type RefObject } from 'react'

/** The text in a controlled or uncontrolled field. Call `setTyped` on change. */
export function useCurrentValue(
  ref: RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
  value: unknown,
  defaultValue: unknown,
) {
  const initial = String(defaultValue ?? '')
  const [typed, setTyped] = useState(initial)

  // A form reset changes the field without firing onChange.
  useEffect(() => {
    const form = ref.current?.form
    const reset = () => setTyped(initial)
    form?.addEventListener('reset', reset)
    return () => form?.removeEventListener('reset', reset)
  }, [ref, initial])

  return [String(value ?? typed), setTyped] as const
}
