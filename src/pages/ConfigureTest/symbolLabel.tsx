// The result names carry their symbol's index in plain text, for search and
// screen readers; on screen it is set below the line, as in the design.
const indices = /(?<=[Eσε])(low|high|ₜ|[bmxy](?![a-z]))|(?<=Sm)\(rel\)/g

export function symbolLabel(text: string) {
  const parts = []
  let end = 0
  for (const match of text.matchAll(indices)) {
    parts.push(
      text.slice(end, match.index),
      <sub key={match.index}>{match[0] === 'ₜ' ? 't' : match[0]}</sub>,
    )
    end = match.index + match[0].length
  }
  parts.push(text.slice(end))
  return parts
}
