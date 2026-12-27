# Genre Index: native DOM API

[Source](index.html) · [Runtime](genre-index.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#query` | input; type=search | input: literal lowercase title query |
| `#genre` | select; no declared attributes | input: exact genre filter |

- `#genre`: All (`All`), Art (`Art`), Science (`Science`), Stories (`Stories`)

Declared output nodes:

- `#summary` (span)
- `#index` (div)
- `#status` (p) role=status

Five fixed fictional title/category pairs. Search literal lowercased substring of title only; selected genre exact category or All. Intersection preserves original array order; summary visible matches. No actual library catalog, book retrieval, record or search network.

Search not trimmed and not category search (unless text in title); exact genre filter intersects. Empty string matches all titles in selected category; no free sorting, edited records or export. Fixed toy titles only.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
