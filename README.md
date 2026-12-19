# tx4-app

React + TypeScript app built with Vite.

## Requirements

Node.js 26 (see `.nvmrc`).

## Getting started

```sh
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Serve the production build |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Lint with Oxlint |
| `npm run typecheck` | Type-check only |
| `npm run format` | Format with Prettier |

## Structure

```
src/
  assets/       static files imported by code
  components/   reusable UI components
  hooks/        custom hooks
  pages/        page-level components
  styles/       global.css, generated from Figma
  test/         test setup
  types/        shared types
  utils/        helper functions
```

Import from `src` with the `@/` alias.

## Design system page

Run `npm run dev` and open `/#/design-system` to browse the foundations and try the components.
To add a component, write a story like `src/pages/StyleGuide/searchStory.tsx` and list it in
`StyleGuidePage.tsx`.

## Design tokens

`src/styles/global.css` is generated from the OneX design system by the Claude skill in
`.claude/skills/create-global-css`. Do not edit it by hand.

## Icons and logos

`<Icon name="system/search" />` and `<Logo name="roell-logo" />` are generated from the Figma
Iconography page. Save a local copy of the design file, then run
`node scripts/fig-to-icons.mjs OneX-Design-System.fig`.

## Claude skills

- `/create-global-css` generates `src/styles/global.css` from the Figma design system.
- `/create-component <figma link>` writes a component spec, builds the React component, then reviews and fixes it.
