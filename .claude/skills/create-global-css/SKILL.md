---
name: create-global-css
description: Read Figma design files (links or local .fig exports) and create or update this app's global CSS file with their colour, typography, spacing, radius, border and shadow tokens. Use whenever the user shares a figma.com link or a .fig file and wants styles, CSS, a theme, variables or design tokens, and whenever the design file has changed and the CSS needs syncing, even if they do not say "global CSS".
---

# Figma to global CSS

Output: `src/styles/global.css`, imported once in `src/main.tsx`.

The file is generated, so change tokens in Figma (or in the script) and regenerate. Hand edits
are lost on the next run.

## 1. Get the design data

For each link, the file key is the path segment after `/design/`.

**Local export (preferred).** It holds every variable and style, and the bundled script turns it
into CSS with no network access. Look for a `*.fig` file in the repo root. If there is none, or it
may be older than the linked design, ask the user for a fresh one: in Figma, main menu → File →
Save local copy. A link and a file name do not prove they are the same design, so say which
export you used and its date.

**Figma connector.** If Figma tools are available, use them to check that the export is current,
or as the source when there is no export:

- `get_metadata` without a node ID lists the pages. With a page ID it lists layers (the output
  can be very large, so search it instead of reading it all).
- `get_variable_defs` needs the ID of a layer, such as a section on a foundation page. A page ID
  fails with "nothing selected". It returns only what that layer uses, so read the colour,
  typography, spacing, radius and elevation pages and tell the user which ones you covered.
- Where a variable has a "web code syntax" set in Figma, the result uses that label instead of
  the variable name. Those labels can be stale or duplicated, so compare by value and keep the
  naming rules below.

If the live values differ from the export, ask for a fresh export.

If neither works, stop and tell the user what is needed. Do not guess token values from
screenshots or from memory: a plausible but wrong colour is hard to spot later.

## 2. Generate

From the repo root:

```sh
node .claude/skills/create-global-css/scripts/fig-to-css.mjs "<file>.fig"
npx prettier --write src/styles/global.css
```

Several `.fig` paths can be passed; where names collide, the first file wins. `--out <path>`
changes the destination. The script needs `npm install` to have been run (it uses `kiwi-schema`).

### Grid and layout

Breakpoints, margins, gutters and side navigation widths are not Figma variables. They are
written on the grid page (Foundations > Grid system & Layout), so they are kept in `layout.json`
beside this file, which the script reads. When the user links that page or it may have changed,
screenshot it, compare it with `layout.json` and update the file. Where the page text, its
diagrams and the built components disagree, prefer the component and tell the user about the
conflict.

`layout.json` holds the OneX rules. For another design system, replace it.

## 3. Wire up and verify

- `src/main.tsx` imports `@/styles/global.css`. Remove any older global stylesheet it replaces,
  after moving over rules that are still needed.
- Run `npm run build` and `npm test`.
- Compare a few brand and status colours with the design.

## 4. Report

Tell the user the source used, the counts the script printed, and its warnings in plain words.
Warnings usually mean the design file has duplicate or conflicting definitions, which the
designer should fix.

## Naming rules

| Figma                                | CSS                                     |
| ------------------------------------ | --------------------------------------- |
| `Colour/Teal/500`                    | `--colour-teal-500`                     |
| `Action/Idle` (alias)                | `--action-idle: var(--colour-teal-500)` |
| `Spacing` collection, `200`          | `--spacing-200`                         |
| `Corner Radius` collection, `Large`  | `--radius-large`                        |
| `Typography/Font Size/H1`            | `--font-size-h1` (rem)                  |
| Effect style `Elevation/Shadow/Card` | `--shadow-card`                         |
| Text style `Heading/H1`              | `.text-heading-h1`                      |

Only collections owned by the file are exported. Collections copied from other libraries are
skipped, so their tokens do not mix into this design system.

In components, prefer semantic or component tokens (`--action-idle`,
`--button-primary-background-default`) over raw colours (`--colour-teal-500`), so a theme change
reaches them.
