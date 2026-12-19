import type { ReactNode } from 'react'

export type Control =
  | { type: 'text'; initial: string }
  | { type: 'boolean'; initial: boolean }
  | { type: 'select'; initial: string; options: string[] }

export type Args = Record<string, string | boolean>

export type Story = {
  name: string
  description: string
  /** Needs the full width: a wide preview and one example per row. */
  wide?: boolean
  controls: Record<string, Control>
  render: (args: Args, log: (event: string) => void) => ReactNode
  /** The JSX that produces the current preview. */
  code: (args: Args) => string
  examples: { name: string; args: Args }[]
}

export const initialArgs = (story: Story): Args =>
  Object.fromEntries(
    Object.entries(story.controls).map(([key, c]) => [key, c.initial]),
  )
