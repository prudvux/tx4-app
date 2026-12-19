import { useState } from 'react'
import { Icon, icons, type IconName, type IconSize } from '@/components/Icon'
import { Logo, logos, type LogoName } from '@/components/Logo'
import { Search } from '@/components/Search'
import { Select } from '@/components/Select'

const names = Object.keys(icons) as IconName[]

const colours = ['--icon-default', '--icon-action-secondary', '--icon-disabled']

export function Icons() {
  const [query, setQuery] = useState('')
  const [size, setSize] = useState<IconSize>('medium')
  const [colour, setColour] = useState(colours[0])
  const [copied, setCopied] = useState('')

  const needle = query.trim().toLowerCase()
  const matches = names.filter((name) => name.includes(needle))
  const categories = [...new Set(matches.map((name) => name.split('/')[0]))]

  const copy = (name: IconName) => {
    const code = `<Icon name="${name}"${size === 'medium' ? '' : ` size="${size}"`} />`
    navigator.clipboard?.writeText(code).then(() => setCopied(code))
  }

  return (
    <>
      <p>
        {names.length} icons from the OneX Iconography page, based on PrimeNG
        and Phosphor. Click one to copy its code.
      </p>
      <div className="sg-toolbar">
        <div className="sg-filter">
          <Search
            aria-label="Filter icons"
            placeholder="Filter icons"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <Select
          className="sg-toolbar__field"
          aria-label="Size"
          options={[
            { value: 'small', label: 'Small (16px)' },
            { value: 'medium', label: 'Medium (24px)' },
            { value: 'large', label: 'Large (32px)' },
          ]}
          value={size}
          onValueChange={(value) => setSize(value as IconSize)}
        />
        <Select
          className="sg-toolbar__field sg-toolbar__field--wide"
          aria-label="Colour"
          options={colours.map((token) => ({ value: token, label: token }))}
          value={colour}
          onValueChange={setColour}
        />
      </div>
      <p className="sg-value" role="status">
        {copied && `Copied ${copied}`}
      </p>
      {matches.length === 0 && <p>No icons match “{query}”.</p>}
      {categories.map((category) => (
        <section key={category}>
          <h2 className="sg-category">{category.replaceAll('-', ' ')}</h2>
          <ul className="sg-icons">
            {matches
              .filter((name) => name.startsWith(`${category}/`))
              .map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    className="sg-icon"
                    onClick={() => copy(name)}
                  >
                    <Icon
                      name={name}
                      size={size}
                      style={{ color: `var(${colour})` }}
                    />
                    <span>{name.split('/')[1]}</span>
                  </button>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  )
}

export function Logos() {
  return (
    <ul className="sg-swatches sg-logos">
      {(Object.keys(logos) as LogoName[]).map((name) => (
        <li key={name} className="sg-card">
          <span className="sg-logo">
            <Logo name={name} />
          </span>
          <code>{`<Logo name="${name}" />`}</code>
          <span className="sg-value">
            {logos[name].width} × {logos[name].height}
          </span>
        </li>
      ))}
    </ul>
  )
}
