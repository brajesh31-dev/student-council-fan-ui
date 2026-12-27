# Shelf Order: native DOM API

[Source](index.html) · [Runtime](shelf-order.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#a` | select; no declared attributes | read first one-based position |
| `#b` | select; no declared attributes | read second one-based position |
| `#swap` | button; no declared attributes | click: exchange distinct positions |
| `#undo` | button; no declared attributes | click: restore previous array |

- `#a`: 1 (`1`), 2 (`2`), 3 (`3`), 4 (`4`)
- `#b`: 2 (`2`), 1 (`1`), 3 (`3`), 4 (`4`)

Declared output nodes:

- `#summary` (span)
- `#shelf` (div)
- `#status` (p) role=status

Four fixed fictional code/title pairs initially codes300,100,400,200. Swap reads two native one-based position values, converts indices and exchanges rows; same position no-op without snapshot. Undo pops previous array. Summary SORTED iff displayed adjacent codes nondecreasing (string comparator; codes equal-width). No actual book organization, database, retrieval, shelving or export.

Position values one-based in host options. Selecting alone does not reorder, equal positions ignored, no automatic sort. Native bounds expected; actual code uses string comparison, suitable fixed three-digit tokens not general numeric sorting. No export or physical library service.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
