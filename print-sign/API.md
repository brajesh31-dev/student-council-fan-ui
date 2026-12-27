# Print Sign: native DOM API

[Source](index.html) · [Runtime](print-sign.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#label` | input; value=Book fair; maxlength=40 | input: mirror fictional sign text |
| `#direction` | select; no declared attributes | input: selected glyph |
| `#orientation` | select; no declared attributes | input: set layout attribute |

- `#direction`: Right (`→`), Left (`←`), Ahead (`↑`)
- `#orientation`: Landscape (`Landscape`), Portrait (`Portrait`)

Declared output nodes:

- `#summary` (span)
- `#sign` (div)
- `#arrow` (span)
- `#sign-text` (strong)
- `#status` (p) role=status

Native label, directional glyph choice and orientation. Draw copies raw label and arrow as text, writes data-orientation on sign; summary orientation uppercased. This is local decorative sign preview only, not physical wayfinding, real direction, official sign, actual event or print output.

Native direction option values are arrow symbols, not label words. Label can be blank, summary unchanged. The layout orientation changes CSS data attribute only; no readiness or sign correctness validation. No file download, print action or official signal.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
