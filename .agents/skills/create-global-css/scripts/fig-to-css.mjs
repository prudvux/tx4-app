// Generate a global CSS file (design tokens + base styles) from local Figma exports.
// Usage: node fig-to-css.mjs <file.fig> [more.fig ...] [--out src/styles/global.css]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname } from 'node:path'
import { inflateRawSync, zstdDecompressSync } from 'node:zlib'

const { decodeBinarySchema, compileSchema } = createRequire(import.meta.url)(
  'kiwi-schema',
)

const args = process.argv.slice(2)
const outAt = args.indexOf('--out')
const out = outAt >= 0 ? args.splice(outAt, 2)[1] : 'src/styles/global.css'
if (!args.length || !out) {
  console.error(
    'Usage: node fig-to-css.mjs <file.fig> [more.fig ...] [--out <file.css>]',
  )
  process.exit(1)
}

const warnings = new Set()

/** A .fig export is a zip; return the bytes of one entry. */
function zipEntry(zip, wanted) {
  let end = zip.length - 22
  while (end >= 0 && zip.readUInt32LE(end) !== 0x06054b50) end--
  if (end < 0) return null
  let at = zip.readUInt32LE(end + 16)
  for (let i = 0; i < zip.readUInt16LE(end + 10); i++) {
    const method = zip.readUInt16LE(at + 10)
    const size = zip.readUInt32LE(at + 20)
    const nameLength = zip.readUInt16LE(at + 28)
    const local = zip.readUInt32LE(at + 42)
    if (zip.toString('utf8', at + 46, at + 46 + nameLength) === wanted) {
      const start =
        local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28)
      const data = zip.subarray(start, start + size)
      return method === 8 ? inflateRawSync(data) : data
    }
    at +=
      46 + nameLength + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32)
  }
  return null
}

/** Decode the document nodes. The file carries its own binary schema in the first chunk. */
function readNodes(path) {
  const file = readFileSync(path)
  const canvas =
    file.toString('latin1', 0, 2) === 'PK' ? zipEntry(file, 'canvas.fig') : file
  if (!canvas || canvas.toString('latin1', 0, 8) !== 'fig-kiwi') {
    throw new Error(`${path} is not a Figma .fig export`)
  }
  const chunks = []
  for (let at = 12; at < canvas.length;) {
    const size = canvas.readUInt32LE(at)
    chunks.push(canvas.subarray(at + 4, at + 4 + size))
    at += 4 + size
  }
  const unpack = (c) =>
    c.readUInt32LE(0) === 0xfd2fb528 ? zstdDecompressSync(c) : inflateRawSync(c)
  const schema = compileSchema(decodeBinarySchema(unpack(chunks[0])))
  return schema.decodeMessage(unpack(chunks[1])).nodeChanges
}

const id = (guid) => guid && `${guid.sessionID}:${guid.localID}`
const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
const rem = (px) => `${+(px / 16).toFixed(4)}rem`
const hex = ({ r, g, b, a }) =>
  '#' +
  [r, g, b, ...(a < 1 ? [a] : [])]
    .map((v) =>
      Math.round(v * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')

/** CSS custom property name, without the leading dashes. */
function propertyName(collection, name) {
  const path = slug(name)
  if (collection === 'Spacing') return `spacing-${path}`
  if (collection === 'Corner Radius') return `radius-${path}`
  if (collection === 'Border Width') return `border-width-${path}`
  return path.replace(/^typography-/, '')
}

function cssNumber(property, value) {
  if (/^font-weight/.test(property)) return String(value)
  if (/^(font-size|line-height)/.test(property)) return rem(value)
  if (/opacity/.test(property)) return `${value}%`
  return value === 0 ? '0' : `${value}px`
}

const tokens = new Map() // mode -> Map(property -> { value, group })
const shadows = new Map()
const textStyles = new Map() // class -> Map(css body -> count)
const families = new Set()

for (const path of args) {
  const nodes = readNodes(path)
  // Only collections owned by this file; library copies would add other brands' tokens.
  const sets = new Map(
    nodes
      .filter(
        (n) =>
          n.type === 'VARIABLE_SET' && !n.isSoftDeleted && !n.sourceLibraryKey,
      )
      .map((n) => [id(n.guid), n]),
  )
  const variables = nodes.filter(
    (n) => n.type === 'VARIABLE' && !n.isSoftDeleted,
  )
  const byId = new Map(variables.map((v) => [id(v.guid), v]))
  const byKey = new Map(variables.filter((v) => v.key).map((v) => [v.key, v]))
  const setOf = (v) => sets.get(id(v.variableSetID?.guid))

  const resolve = (property, data, depth = 0) => {
    const value = data?.value ?? {}
    if (value.alias) {
      const target =
        byId.get(id(value.alias.guid)) ?? byKey.get(value.alias.assetRef?.key)
      if (!target || depth > 8) return null
      const set = setOf(target)
      if (set) return `var(--${propertyName(set.name, target.name)})`
      return resolve(
        property,
        target.variableDataValues.entries[0].variableData,
        depth + 1,
      )
    }
    if (value.colorValue) return hex(value.colorValue)
    if (value.floatValue !== undefined)
      return cssNumber(property, +value.floatValue.toFixed(3))
    if (value.textValue !== undefined && /^font-family/.test(property)) {
      families.add(value.textValue)
      return `'${value.textValue}', system-ui, sans-serif`
    }
    return null
  }

  for (const variable of variables) {
    const set = setOf(variable)
    if (!set) continue
    const property = propertyName(set.name, variable.name)
    if (/^font-style/.test(property)) continue // Figma style names, not CSS values
    for (const entry of variable.variableDataValues.entries) {
      const mode = set.variableSetModes.findIndex(
        (m) => id(m.id) === id(entry.modeID),
      )
      if (mode < 0) continue
      const value = resolve(property, entry.variableData)
      if (value === null) {
        warnings.add(
          `skipped ${set.name}/${variable.name}: value cannot be expressed in CSS`,
        )
        continue
      }
      const modeName = mode === 0 ? '' : slug(set.variableSetModes[mode].name)
      if (!tokens.has(modeName)) tokens.set(modeName, new Map())
      const existing = tokens.get(modeName).get(property)
      if (existing && existing.value !== value) {
        warnings.add(
          `--${property} is defined twice (${existing.value} and ${value}); kept first`,
        )
      }
      if (!existing)
        tokens.get(modeName).set(property, { value, group: set.name })
    }
  }

  for (const style of nodes.filter((n) => n.styleType && !n.isSoftDeleted)) {
    if (
      style.styleType === 'EFFECT' &&
      style.name.startsWith('Elevation/Shadow/')
    ) {
      const value = (style.effects ?? [])
        .filter((e) => e.type === 'DROP_SHADOW' && e.visible !== false)
        .map(
          (e) =>
            `${e.offset.x}px ${e.offset.y}px ${e.radius}px ${e.spread ?? 0}px ${hex(e.color)}`,
        )
        .join(', ')
      const name = `shadow-${slug(style.name.replace('Elevation/Shadow/', ''))}`
      if (value && !shadows.has(name)) shadows.set(name, value)
    }
    if (style.styleType === 'TEXT') textStyles.set(style, style)
  }
}

// Text styles become classes, limited to the design system's own font family.
const classes = new Map()
for (const style of textStyles.values()) {
  if (!families.has(style.fontName?.family)) continue
  const weight = {
    Regular: 400,
    Medium: 500,
    Semibold: 600,
    'Semi Bold': 600,
    Bold: 700,
  }
  const { value, units } = style.lineHeight ?? {}
  const lineHeight =
    units === 'PIXELS' && value > 0
      ? rem(value)
      : units === 'PERCENT'
        ? +(value / 100).toFixed(3)
        : units === 'RAW'
          ? +value.toFixed(3)
          : 'normal'
  const lines = [
    'font-family: var(--font-family-primary);',
    `font-size: ${rem(style.fontSize)};`,
    `font-weight: ${weight[style.fontName.style] ?? 400};`,
    `line-height: ${lineHeight};`,
  ]
  const spacing = style.letterSpacing
  if (spacing?.value) {
    // Figma percentages are relative to the font size, which is what `em` means.
    const amount =
      spacing.units === 'PERCENT'
        ? `${+(spacing.value / 100).toFixed(4)}em`
        : `${+spacing.value.toFixed(3)}px`
    lines.push(`letter-spacing: ${amount};`)
  }
  const body = lines.join('\n  ')
  const name = `text-${slug(style.name)}`
  if (!classes.has(name)) classes.set(name, new Map())
  classes.get(name).set(body, (classes.get(name).get(body) ?? 0) + 1)
}

if (!tokens.get('')?.size) {
  console.error('No local variables found, so nothing was written.')
  process.exit(1)
}

function block(selector, entries) {
  let group
  const lines = [...entries].map(([property, token]) => {
    const heading =
      token.group === group ? '' : `\n  /* ${(group = token.group)} */\n`
    return `${heading}  --${property}: ${token.value};`
  })
  return `${selector} {${lines.join('\n')}\n}\n`
}

const root = new Map(tokens.get(''))
for (const [name, value] of shadows)
  root.set(name, { value, group: 'Elevation' })

const has = (name) => root.has(name)
const tokenOr = (name, fallback) => (has(name) ? `var(--${name})` : fallback)

// Grid rules are documented as text on a Figma page, not stored as variables, so they are
// transcribed into layout.json next to the skill.
function layoutCss() {
  const layout = JSON.parse(
    readFileSync(new URL('../layout.json', import.meta.url), 'utf8'),
  )
  const [base, ...larger] = layout.breakpoints
  const gaps = (b, indent) =>
    `${indent}--layout-margin: ${b.margin}px;\n${indent}--layout-gutter: ${b.gutter}px;`
  return [
    `/* Layout: ${layout.source} */`,
    `:root {
  --layout-columns: ${layout.columns};
  --layout-side-nav-collapsed: ${layout.sideNav.collapsed}px;
  --layout-side-nav-expanded: ${layout.sideNav.expanded}px;
${gaps(base, '  ')}
}
`,
    ...larger.map(
      (b) => `@media (min-width: ${b.minWidth}px) {
  :root {
${gaps(b, '    ')}
  }
}
`,
    ),
    `.layout-grid {
  display: grid;
  grid-template-columns: repeat(var(--layout-columns), minmax(0, 1fr));
  gap: var(--layout-gutter);
  padding-inline: var(--layout-margin);
}
`,
    ...layout.spans.map(
      (n) => `.layout-col-${n} {\n  grid-column: span ${n};\n}\n`,
    ),
  ].join('\n')
}

const css = [
  '/* Generated by .claude/skills/create-global-css. Do not edit by hand: regenerate instead. */\n',
  block(':root', root),
  ...[...tokens]
    .filter(([mode]) => mode)
    .map(([mode, t]) => block(`[data-theme='${mode}']`, t)),
  `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: ${tokenOr('surface-canvas', 'Canvas')};
  color: ${tokenOr('text-default-body', 'CanvasText')};
  font-family: ${tokenOr('font-family-primary', 'system-ui, sans-serif')};
  font-size: ${tokenOr('font-size-body-small', '1rem')};
  line-height: 1.5;
}

h1,
h2,
h3 {
  color: ${tokenOr('text-default-heading', 'inherit')};
}

:focus-visible {
  outline: ${tokenOr('border-width-focused', '2px')} solid ${tokenOr('border-focus', 'Highlight')};
  outline-offset: 2px;
}
`,
  ...[...classes].map(([name, variants]) => {
    const ranked = [...variants].sort((a, b) => b[1] - a[1])
    if (ranked.length > 1) {
      warnings.add(
        `.${name} has ${ranked.length} different definitions; kept the most common`,
      )
    }
    return `.${name} {\n  ${ranked[0][0]}\n}\n`
  }),
  layoutCss(),
].join('\n')

mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, css)
console.log(
  `Wrote ${out}: ${root.size} custom properties, ${classes.size} text classes, ` +
    `${tokens.size} mode(s).`,
)
for (const warning of warnings) console.log(`warning: ${warning}`)
