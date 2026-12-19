import { useState, type ReactNode } from 'react'
import { InputText } from '@/components/InputText'
import { Search } from '@/components/Search'
import { textStyles, tokens, tokensStartingWith, type Token } from './tokens'

/** A token name that copies `var(--name)` when clicked. */
function TokenName({ name }: { name: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="sg-token"
      title="Copy"
      onClick={() =>
        navigator.clipboard
          ?.writeText(`var(${name})`)
          .then(() => setCopied(true))
      }
      onBlur={() => setCopied(false)}
    >
      {copied ? 'Copied' : name}
    </button>
  )
}

const colourGroups = ['Semantic', 'Components', 'Primitives']

export function Colours() {
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()
  const matches = tokens.filter(
    (token) =>
      token.resolved.startsWith('#') &&
      colourGroups.includes(token.section) &&
      `${token.name} ${token.resolved}`.toLowerCase().includes(needle),
  )

  return (
    <>
      <div className="sg-filter">
        <Search
          aria-label="Filter colours"
          placeholder="Filter by name or hex"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      {matches.length === 0 && <p>No colours match “{query}”.</p>}
      {colourGroups.map((group) => {
        const inGroup = matches.filter((token) => token.section === group)
        if (inGroup.length === 0) return null
        return (
          <section key={group}>
            <h2>
              {group} ({inGroup.length})
            </h2>
            <ul className="sg-swatches">
              {inGroup.map((token) => (
                <li key={token.name} className="sg-card">
                  <span
                    className="sg-swatch"
                    style={{ background: `var(${token.name})` }}
                  />
                  <TokenName name={token.name} />
                  <span className="sg-value">{token.resolved}</span>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </>
  )
}

function TokenRows({
  list,
  preview,
}: {
  list: Token[]
  preview: (token: Token) => ReactNode
}) {
  return (
    <ul className="sg-rows">
      {list.map((token) => (
        <li key={token.name} className="sg-row">
          <TokenName name={token.name} />
          <span className="sg-value">{token.resolved}</span>
          <span>{preview(token)}</span>
        </li>
      ))}
    </ul>
  )
}

export function Typography() {
  const [sample, setSample] = useState('The quick brown fox 0123456789')
  return (
    <>
      <div className="sg-filter">
        <InputText
          label="Sample text"
          value={sample}
          onChange={(event) => setSample(event.target.value)}
        />
      </div>
      <h2>Text styles</h2>
      <ul className="sg-rows">
        {textStyles.map((style) => (
          <li key={style} className="sg-row sg-row--type">
            <code>.{style}</code>
            <span className={style}>{sample}</span>
          </li>
        ))}
      </ul>
      <h2>Font tokens</h2>
      <TokenRows
        list={[
          ...tokensStartingWith('--font-'),
          ...tokensStartingWith('--line-height-'),
          ...tokensStartingWith('--letter-spacing-'),
        ]}
        preview={() => null}
      />
    </>
  )
}

const byPixels = (list: Token[]) =>
  [...list].sort((a, b) => parseFloat(a.resolved) - parseFloat(b.resolved))

export function Spacing() {
  return (
    <TokenRows
      list={byPixels(tokensStartingWith('--spacing-'))}
      preview={(token) => (
        <span className="sg-bar" style={{ width: `var(${token.name})` }} />
      )}
    />
  )
}

export function Radius() {
  return (
    <>
      <h2>Corner radius</h2>
      <TokenRows
        list={byPixels(tokensStartingWith('--radius-'))}
        preview={(token) => (
          <span
            className="sg-box"
            style={{ borderRadius: `var(${token.name})` }}
          />
        )}
      />
      <h2>Border width</h2>
      <TokenRows
        list={tokensStartingWith('--border-width-')}
        preview={(token) => (
          <span
            className="sg-box"
            style={{ borderWidth: `var(${token.name})` }}
          />
        )}
      />
    </>
  )
}

export function Elevation() {
  return (
    <ul className="sg-swatches">
      {tokensStartingWith('--shadow-').map((token) => (
        <li
          key={token.name}
          className="sg-card sg-card--shadow"
          style={{ boxShadow: `var(${token.name})` }}
        >
          <TokenName name={token.name} />
          <span className="sg-value">{token.resolved}</span>
        </li>
      ))}
    </ul>
  )
}

export function Layout() {
  return (
    <>
      <p>
        Margins and gutters change with the window width. Resize to see the grid
        respond.
      </p>
      <div className="layout-grid sg-grid">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="sg-column">
            {i + 1}
          </span>
        ))}
        {[8, 4, 6, 6, 3, 3, 3, 3].map((span, i) => (
          <span key={i} className={`sg-column layout-col-${span}`}>
            col-{span}
          </span>
        ))}
      </div>
      <h2>Layout tokens (base values)</h2>
      <TokenRows list={tokensStartingWith('--layout-')} preview={() => null} />
    </>
  )
}
