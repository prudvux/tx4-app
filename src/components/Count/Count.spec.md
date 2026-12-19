# Count

Source: https://www.figma.com/design/hTLswAefdHIRgyClOUcu9W/OneX-Design-System?node-id=282-6101 (read 2026-12-18)

Component sets `Count` (2008:64789, 2008:64842, 2008:64863, 2008:64934), property `Property 1` = Default, Variant2 … Variant35.

## Purpose and usage

The large percentage readout of the Away Mode / Screensaver screen (see the Screensaver screen, built next). It shows how far a test has progressed, 0% to 100%, and counts up one step at a time.

- Use it for one big progress number on a display that is read from a distance.
- Do not use it for ordinary progress in a form or a table; use a progress bar or text for that.
- Its text colour must contrast with what is behind it, so the screen (not the number) decides the colour.

## Anatomy

One part: the number with a percent sign, right-aligned inside a 332px box with 10px padding.

## Variants

The design's 101 variants are one value each, so they become one prop.

| Property | Values                | Default | Figma                            |
| -------- | --------------------- | ------- | -------------------------------- |
| value    | whole number 0 to 100 | 0       | `Property 1` Default … Variant35 |
| tone     | `light` \| `dark`     | derived | text colour, see below           |
| animate  | boolean               | false   | prototype "after delay" step     |

Text shown: `0%`, `01%` … `09%`, `10%` … `99%`, `100%`. That is two digits for 1 to 99, and no padding for 0 and 100.

Tone in the design: `light` for 0 to 25 and 91 to 100, `dark` for 26 to 90. The design makes this follow the phase (Elastic, Yielding, Breaking, Fractured), whose background is green, yellow, orange and red. Without a phase, the component derives the tone from the value the same way. The caller can override it.

## Sizes

One size.

| Size | Width | Padding | Gap | Radius | Text style                               | Icon size |
| ---- | ----- | ------- | --- | ------ | ---------------------------------------- | --------- |
| -    | 332px | 10px    | -   | -      | Segoe UI Bold, 120px, line-height normal | none      |

## Colours by variant and state

| Variant    | State | Background  | Text                               | Border | Icon |
| ---------- | ----- | ----------- | ---------------------------------- | ------ | ---- |
| tone light | -     | transparent | `--colour-neutral-50` (#f7f8f9)    | none   | none |
| tone dark  | -     | transparent | `--text-default-heading` (#212324) | none   | none |

The light text is named `--text-disabled` in Figma, but that name is stale: in `global.css` `--text-disabled` is a mid grey (`--colour-neutral-400`), while the design's value is #f7f8f9, which is `--colour-neutral-50`. I matched by value.

## Behaviour and accessibility

- Not interactive. No hover, focus or disabled state.
- With `animate`, the shown number steps up by 1 every 75ms (the prototype delay) until it reaches `value`. When `value` goes down, it jumps straight to the new value. The 75ms is the design's delay.
- With `prefers-reduced-motion: reduce`, it jumps straight to `value`.
- Role `meter` with `aria-valuenow`, `aria-valuemin` 0, `aria-valuemax` 100 and `aria-valuetext` such as "25%", plus an accessible name (`aria-label`, default "Progress"). Screen readers read the target value, not each step.
- Text stays on one line, right-aligned. The box is 332px wide; the text box narrows if the container is narrower.
- Tabular figures keep the digits from shifting while counting (not in the design; added so the number does not jitter).

## Component API

| Prop            | Type                    | Default      | Description                           |
| --------------- | ----------------------- | ------------ | ------------------------------------- |
| value           | `number`                | `0`          | 0 to 100; rounded and clamped         |
| tone            | `'light' \| 'dark'`     | from `value` | Text colour                           |
| animate         | `boolean`               | `false`      | Count up to `value` in steps          |
| stepMs          | `number`                | `75`         | Time per step while counting          |
| aria-label      | `string`                | `'Progress'` | Name of the meter                     |
| className, rest | `ComponentProps<'div'>` | -            | Passed to the box; `ref` is forwarded |

## Open questions

- The design has no looping or reset: each column of variants simply ends (at 25%, 60%, 90%, 100%). I assumed the counter stops at `value`.
- Tabular figures are my addition.
- The 120px size is fixed. Nothing says it should scale with the screen. For other screen sizes the caller can set `font-size` through `className`.

## Gap analysis

| Requirement                                                 | Status  | Note                                                                             |
| ----------------------------------------------------------- | ------- | -------------------------------------------------------------------------------- |
| 101 values, 0% to 100%, two-digit padding for 1 to 9        | Done    | `formatCount`, tested at the edges                                               |
| 120px Segoe UI Bold, right-aligned, 332px box, 10px padding | Done    | Checked in the browser against the design values                                 |
| Light text for 0 to 25 and 91 to 100, dark for 26 to 90     | Done    | `toneFor`; `tone` overrides                                                      |
| Light colour token                                          | Differs | Figma's `--text-disabled` is stale; `--colour-neutral-50` has the design's value |
| Steps up every 75ms                                         | Done    | `animate`, `stepMs`                                                              |
| Reduced motion                                              | Done    | Not in the design; jumps to the value                                            |
| Accessible name and value                                   | Done    | `role="meter"`, `aria-valuetext`; not in the design                              |
| Looping or reset after the last step                        | Missing | Not designed; the caller changes `value`                                         |
| Tabular figures                                             | Differs | Added so the digits do not jitter                                                |
