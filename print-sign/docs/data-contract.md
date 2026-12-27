# Print Sign: actual DOM state and data contract

[Implementation](../print-sign.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#label` | input; value=Book fair; maxlength=40 | input: mirror fictional sign text |
| `#direction` | select; no declared attributes | input: selected glyph |
| `#orientation` | select; no declared attributes | input: set layout attribute |

- `#direction`: Right (`→`), Left (`←`), Ahead (`↑`)
- `#orientation`: Landscape (`Landscape`), Portrait (`Portrait`)

## Declared outputs

- `#summary` (span)
- `#sign` (div)
- `#arrow` (span)
- `#sign-text` (strong)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native label, directional glyph choice and orientation. Draw copies raw label and arrow as text, writes data-orientation on sign; summary orientation uppercased. This is local decorative sign preview only, not physical wayfinding, real direction, official sign, actual event or print output.

## Edge behavior

Native direction option values are arrow symbols, not label words. Label can be blank, summary unchanged. The layout orientation changes CSS data attribute only; no readiness or sign correctness validation. No file download, print action or official signal.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
