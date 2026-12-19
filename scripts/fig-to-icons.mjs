// Export the icons and logos on the Figma "Iconography" page to TypeScript.
// Usage: node scripts/fig-to-icons.mjs OneX-Design-System.fig
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { inflateRawSync, zstdDecompressSync } from 'node:zlib'

const { decodeBinarySchema, compileSchema } = createRequire(import.meta.url)(
  'kiwi-schema',
)
const PAGE = 'Iconography'
let blobs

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
  const message = schema.decodeMessage(unpack(chunks[1]))
  blobs = message.blobs
  return message.nodeChanges
}

const id = (guid) => guid && `${guid.sessionID}:${guid.localID}`
const hex = ({ r, g, b }) =>
  '#' +
  [r, g, b]
    .map((v) =>
      Math.round(v * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')
const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const figPath = process.argv[2] ?? 'OneX-Design-System.fig'
const nodes = readNodes(figPath)
const byId = new Map(nodes.map((n) => [id(n.guid), n]))
const children = new Map()
for (const node of nodes) {
  const parent = id(node.parentIndex?.guid)
  if (!parent) continue
  if (!children.has(parent)) children.set(parent, [])
  children.get(parent).push(node)
}
for (const list of children.values())
  list.sort((a, b) =>
    a.parentIndex.position < b.parentIndex.position ? -1 : 1,
  )
const childrenOf = (node) => children.get(id(node.guid)) ?? []

const IDENTITY = { m00: 1, m01: 0, m02: 0, m10: 0, m11: 1, m12: 0 }
const multiply = (a, b) => ({
  m00: a.m00 * b.m00 + a.m01 * b.m10,
  m01: a.m00 * b.m01 + a.m01 * b.m11,
  m02: a.m00 * b.m02 + a.m01 * b.m12 + a.m02,
  m10: a.m10 * b.m00 + a.m11 * b.m10,
  m11: a.m10 * b.m01 + a.m11 * b.m11,
  m12: a.m10 * b.m02 + a.m11 * b.m12 + a.m12,
})

function pathData(blob, m) {
  const bytes = Buffer.from(blobs[blob].bytes)
  let at = 0
  let d = ''
  const point = () => {
    const x = bytes.readFloatLE(at)
    const y = bytes.readFloatLE(at + 4)
    at += 8
    const round = (v) => +v.toFixed(2)
    return `${round(m.m00 * x + m.m01 * y + m.m02)} ${round(m.m10 * x + m.m11 * y + m.m12)}`
  }
  const commands = ['Z', 'M', 'L', 'Q', 'C']
  const points = [0, 1, 1, 2, 3]
  while (at < bytes.length) {
    const command = bytes[at++]
    d +=
      commands[command] +
      Array.from({ length: points[command] }, point).join(' ')
  }
  return d
}

const visiblePaint = (paints) =>
  paints?.find((p) => p.visible !== false && p.opacity !== 0 && p.color)

/** Glyph outlines of a text layer, which are stored in em units with y up. */
function glyphs(node, matrix) {
  return (node.derivedTextData?.glyphs ?? []).map((glyph) => {
    const size = glyph.fontSize
    const place = {
      m00: size,
      m01: 0,
      m02: glyph.position.x,
      m10: 0,
      m11: -size,
      m12: glyph.position.y,
    }
    return { commandsBlob: glyph.commandsBlob, matrix: multiply(matrix, place) }
  })
}

const pathKey = (guids) => guids.map(id).join('/')

/**
 * Collect the painted outlines of a node and everything inside it. Inside an
 * instance, `changes` holds the overridden and computed values of its layers.
 */
function shapes(node, matrix, isRoot, out, changes = new Map(), path = []) {
  const change = changes.get(path.join('/'))
  const layer = { ...node, ...change }
  if (layer.visible === false || layer.mask) return out
  // The backgrounds of the frames that hold an icon are not part of it.
  const container = ['SYMBOL', 'FRAME', 'INSTANCE'].includes(node.type)
  if (!(isRoot || container)) {
    for (const [paints, parts] of [
      [
        layer.fillPaints,
        node.type === 'TEXT' ? glyphs(layer, matrix) : layer.fillGeometry,
      ],
      [layer.strokePaints, layer.strokeGeometry],
    ]) {
      const paint = visiblePaint(paints)
      if (!paint) continue
      for (const part of parts ?? []) {
        // A path may not start with a close command.
        const d = pathData(part.commandsBlob, part.matrix ?? matrix).replace(
          /^Z+/,
          '',
        )
        if (d)
          out.push({
            d,
            colour: hex(paint.color),
            evenOdd: part.windingRule === 'ODD',
          })
      }
    }
  }
  // A boolean operation's own outline already combines its children.
  if (node.type === 'BOOLEAN_OPERATION') return out

  let inside = childrenOf(node)
  let base = matrix
  if (node.type === 'INSTANCE') {
    const main = byId.get(id(node.symbolData?.symbolID))
    if (main) {
      inside = childrenOf(main)
      // Values set further out win over the instance's own.
      const own = new Map()
      for (const entry of [
        ...(node.derivedSymbolData ?? []),
        ...(node.symbolData.symbolOverrides ?? []),
      ]) {
        const key = [...path, pathKey(entry.guidPath.guids)]
          .filter(Boolean)
          .join('/')
        own.set(key, { ...own.get(key), ...entry })
      }
      for (const [key, values] of changes)
        own.set(key, { ...own.get(key), ...values })
      // Without computed values, scale the main component to the instance.
      if (!node.derivedSymbolData?.some((e) => e.transform || e.fillGeometry))
        base = multiply(matrix, {
          ...IDENTITY,
          m00: layer.size.x / main.size.x,
          m11: layer.size.y / main.size.y,
        })
      changes = own
    }
  }
  for (const child of inside) {
    const childPath = [...path, id(child.overrideKey ?? child.guid)]
    const transform =
      changes.get(childPath.join('/'))?.transform ?? child.transform
    shapes(
      child,
      multiply(base, transform ?? IDENTITY),
      false,
      out,
      changes,
      childPath,
    )
  }
  return out
}

function symbolsUnder(node, parent, out = []) {
  if (node.type === 'SYMBOL') out.push({ symbol: node, parent })
  else for (const child of childrenOf(node)) symbolsUnder(child, node, out)
  return out
}

const page = nodes.find((n) => n.type === 'CANVAS' && n.name.includes(PAGE))
if (!page) throw new Error(`No "${PAGE}" page in this file`)

const icons = {}
const logos = {}
const skipped = []
for (const { symbol, parent } of symbolsUnder(page)) {
  const variant = /=\s*(.+)$/.exec(symbol.name)?.[1]
  const setName = variant ? parent.name : symbol.name
  const found = shapes(symbol, IDENTITY, true, [])
  const art = {
    width: +symbol.size.x.toFixed(2),
    height: +symbol.size.y.toFixed(2),
    shapes: found,
  }
  if (setName === 'Brand') {
    const bitmap = childrenOf(symbol)
      .flatMap((c) => c.fillPaints ?? [])
      .find((p) => p.visible !== false && p.image?.hash)
    if (bitmap) {
      const hash = Buffer.from(bitmap.image.hash).toString('hex')
      const image = zipEntry(readFileSync(figPath), `images/${hash}`)
      art.image = `data:image/png;base64,${image.toString('base64')}`
    }
    logos[slug(variant)] = art
    continue
  }
  const parts = setName
    .replace(/naviagtion/i, 'navigation')
    .replace(/^Icons?\s*\/\s*/i, '')
    .split('/')
  const name =
    parts.length > 1
      ? `${slug(parts[0])}/${slug(parts.slice(1).join(' '))}`
      : `general/${slug(parts[0])}`
  const size = variant?.toLowerCase() ?? 'medium'
  // The profile symbol is an avatar with initials, not an icon.
  if (
    name === 'navigation/profile' ||
    !['small', 'medium', 'large'].includes(size) ||
    !found.length ||
    icons[name]?.[size]
  ) {
    skipped.push(`${setName} (${symbol.name})`)
    continue
  }
  // Icons take the text colour, so their paint is dropped, except in
  // multicolour ones such as flags.
  const multicolour = new Set(found.map((s) => s.colour)).size > 1
  icons[name] ??= {}
  icons[name][size] = {
    box: `0 0 ${art.width} ${art.height}`,
    paths: found.map((s) =>
      multicolour
        ? [s.d, s.evenOdd ? 1 : 0, s.colour]
        : s.evenOdd
          ? [s.d, 1]
          : [s.d],
    ),
  }
}

// An SVG in src/assets/logos replaces the logo of the same name, for artwork
// that is wrong or missing in the design file.
const overrides = 'src/assets/logos'
for (const file of readdirSync(overrides).filter((f) => f.endsWith('.svg'))) {
  const svg = readFileSync(`${overrides}/${file}`, 'utf8')
  const [, width, height] = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg)
  logos[file.slice(0, -4)] = {
    width: Number(width),
    height: Number(height),
    shapes: [...svg.matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].map(
      ([, d, colour]) => ({ d, colour: colour.toLowerCase() }),
    ),
  }
}

const header =
  '// Generated by scripts/fig-to-icons.mjs from the OneX Figma file. Do not edit.\n'
const sorted = Object.fromEntries(Object.entries(icons).sort())
writeFileSync(
  'src/components/Icon/icons.generated.ts',
  `${header}
export type IconSize = 'small' | 'medium' | 'large'

/** Each path is [data, evenOdd?, colour?]; only multicolour icons set colour. */
export type IconArt = { box: string; paths: (string | number)[][] }

export const icons = ${JSON.stringify(sorted)} satisfies Record<
  string,
  Partial<Record<IconSize, IconArt>>
>
`,
)
writeFileSync(
  'src/components/Logo/logos.generated.ts',
  `${header}
export const logos = ${JSON.stringify(logos)}
`,
)
console.log(
  `${Object.keys(icons).length} icons, ${Object.keys(logos).length} logos`,
)
console.log('Skipped:', skipped)
for (const [name, l] of Object.entries(logos))
  console.log(name, l.width, l.height, l.shapes.length, l.image?.length, [
    ...new Set(l.shapes.map((s) => s.colour)),
  ])
