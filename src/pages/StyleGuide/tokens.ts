import css from '@/styles/global.css?raw'

export type Token = {
  name: string
  value: string
  /** The value with every var() alias followed. */
  resolved: string
  /** The comment heading the token sits under in global.css. */
  section: string
}

export function parseTokens(source: string): Token[] {
  const found = new Map<string, { value: string; section: string }>()
  let section = ''
  const pattern = /\/\*\s*([^*]+?)\s*\*\/|(--[\w-]+)\s*:\s*([^;{}]+);/g
  for (const [, comment, name, value] of source.matchAll(pattern)) {
    if (comment) section = comment
    // Later definitions are media query overrides; keep the base value.
    else if (!found.has(name)) found.set(name, { value: value.trim(), section })
  }

  const resolve = (value: string, depth = 0): string => {
    const alias = /^var\((--[\w-]+)\)$/.exec(value)?.[1]
    const next = alias ? found.get(alias)?.value : undefined
    return next && depth < 10 ? resolve(next, depth + 1) : value
  }

  return [...found].map(([name, token]) => ({
    name,
    ...token,
    resolved: resolve(token.value),
  }))
}

export const tokens = parseTokens(css)

export const textStyles = [...css.matchAll(/^\.(text-[\w-]+)\s*\{/gm)].map(
  (match) => match[1],
)

export const tokensStartingWith = (prefix: string) =>
  tokens.filter((token) => token.name.startsWith(prefix))
