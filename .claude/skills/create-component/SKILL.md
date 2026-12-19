---
name: create-component
description: Build a reusable React + TypeScript component from a Figma page. Reads the page, writes a markdown spec of every variant, state, size and token, creates the component with tests, then reviews it with a gap analysis and fixes what is missing. Use whenever the user wants to create, build, implement or code a component (button, input, tabs, card, table, header and so on), shares a Figma link to one, or asks to check or fix an existing component against the design, even if they do not mention a spec or a review.
---

# Create a component from Figma

Four stages, in order: **source → spec → build → review**. The spec comes before any code
because it is what the review checks against. Without a written list, a missing state or size
goes unnoticed: the component looks right in the one variant you looked at.

## 1. Source: get the Figma page

You need a Figma link to the component's page or frame. If the user has not given one, ask for it
and wait. A component name alone is not enough: design files often hold several similar
components, and copies from other libraries with the same names.

- The link should carry `node-id`. Take the file key from the path after `/design/`, and turn
  `node-id=268-2377` into `268:2377`.
- If the page holds several components (for example Checkbox and Checkbox box), list them and ask
  which to build. Parts that are only used inside another component are built with it.

Reading it with the Figma connector:

- Call `create_session` once before reading.
- `get_metadata` on the page gives the layer tree. It is often too large to return inline;
  search the saved file for `<symbol` and `<frame` names instead of reading it all. Variant names
  look like `Severity=Primary, State=Hover, Size=Small`.
- `get_screenshot` on the component set and on the documentation section. Download the returned
  URL to a temporary folder and look at the image. Usage rules and do's and don'ts are often only
  written there.
- `get_design_context` on individual variants gives sizes, padding, colours and type. Load the
  `figma-design-to-code` skill before the first call. You do not need every combination: read the
  default, then change one property at a time so each value is seen at least once. Read more
  where two properties interact (such as hover on each severity).
- `get_variable_defs` on a variant gives the variables it uses. It may show a "web code" label
  instead of the variable name, and those labels can be stale, so match by value against
  `src/styles/global.css`.

If the connector is not available or refuses the file, stop and say so. A component guessed from
its name or a single screenshot looks plausible and is wrong in ways that are hard to spot.

## 2. Spec: write `<Name>.spec.md`

Save it at `src/components/<Name>/<Name>.spec.md`, using this template. Write "not specified" where
the design says nothing, so that a gap in the design is visible and not filled in silently.

```markdown
# <Name>

Source: <Figma link> (read <date>)

## Purpose and usage

When to use it, do's and don'ts.

## Anatomy

The parts, which are optional, and their order.

## Variants

| Property | Values | Default |
| -------- | ------ | ------- |

## Sizes

| Size | Height | Padding | Gap | Radius | Text style | Icon size |
| ---- | ------ | ------- | --- | ------ | ---------- | --------- |

## Colours by variant and state

| Variant | State | Background | Text | Border | Icon |
| ------- | ----- | ---------- | ---- | ------ | ---- |

## Behaviour and accessibility

Mouse, keyboard, focus, disabled, loading, overflow and long text; element and ARIA role.

## Component API

| Prop | Type | Default | Description |
| ---- | ---- | ------- | ----------- |

## Open questions

Conflicts, missing values and anything assumed.
```

Name tokens in the tables by their CSS variable (`--button-primary-background-default`), with the
raw value only where no token exists. Component tokens first, then semantic ones; raw colour
scales only if neither fits.

Show the user the open questions. Carry on with a stated assumption for small ones; ask first
when the answer would change the component's API.

## 3. Build

```
src/components/<Name>/
├── <Name>.tsx
├── <Name>.css
├── <Name>.test.tsx
├── <Name>.spec.md
└── index.ts
```

First look in `src/components/` for something to reuse or compose.

Reusable means another screen can use it without editing it:

- Figma variants become typed props with the same names in camelCase (`Severity` →
  `severity: 'primary' | 'secondary'`). Use string unions, not enums, since the TypeScript config
  only allows erasable syntax.
- Interaction states (hover, focus, pressed) are CSS pseudo-classes, not props. Only states the
  application controls (disabled, loading, error, selected) are props.
- Extend the native element's props (`ComponentProps<'button'>`), pass the rest through, accept
  `className`, and forward `ref`, so callers are not blocked by what you did not foresee.
- Content comes from props or `children`. No app data, routing or fetching inside.
- Use native elements where they exist, so keyboard and screen reader behaviour come for free.
  Icon-only controls need an accessible name, enforced by the types where possible.

Styling: plain CSS in `<Name>.css`, imported by the component, with class names prefixed by the
component name. Take colours, spacing, radius, type and shadow from the variables in
`src/styles/global.css`. A hard-coded value stops following the design when tokens change, so use
one only where no token exists, with a comment saying why. If `global.css` is missing or lacks a
token the design uses, run the `create-global-css` skill or report it; do not edit the generated
file.

Icons: reuse ones already in the project; otherwise export the SVG from Figma with
`download_assets`.

Tests cover each variant and size being applied, user interaction, disabled and loading behaviour,
and the accessible name.

Export from `index.ts`, and import elsewhere with `@/components/<Name>`.

## 4. Review, gap analysis, fix

Re-read the spec and the code as if someone else wrote the code.

**Gap analysis.** Go through the spec row by row, checking the code and not your memory of
writing it. Append to the spec:

```markdown
## Gap analysis

| Requirement | Status | Note |
| ----------- | ------ | ---- |
```

Status is `Done`, `Partial`, `Missing` or `Differs`.

**Quality review.**

- API: names match Figma, defaults match, no prop combinations that make no sense
- Accessibility: keyboard use, visible focus, names and roles, not relying on colour alone
- Styling: no hard-coded values that have a token, long text and narrow widths handled
- Code: no unused props or styles, no needless state or effects

**Visual check.** If a browser tool is available, run the app, render the variants and compare
them with the Figma screenshot. Remove any temporary demo code afterwards. If there is no browser,
say that the component was not visually verified: passing tests do not show that it looks right.

**Fix** every gap and issue you can, update the table, and repeat the review until nothing
fixable remains, up to three rounds. Then run:

```sh
npm run format
npm run lint
npm test
npm run build
```

## Report

Tell the user the component's import and a short usage example, what was fixed in review, what
is still open and why (especially design conflicts for the designer), and whether it was checked
visually.
