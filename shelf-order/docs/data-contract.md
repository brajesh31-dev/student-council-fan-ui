# Shelf Order: actual DOM state and data contract

[Implementation](../shelf-order.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | select; no declared attributes | read first one-based position |
| `#b` | select; no declared attributes | read second one-based position |
| `#swap` | button; no declared attributes | click: exchange distinct positions |
| `#undo` | button; no declared attributes | click: restore previous array |

- `#a`: 1 (`1`), 2 (`2`), 3 (`3`), 4 (`4`)
- `#b`: 2 (`2`), 1 (`1`), 3 (`3`), 4 (`4`)

## Declared outputs

- `#summary` (span)
- `#shelf` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed fictional code/title pairs initially codes300,100,400,200. Swap reads two native one-based position values, converts indices and exchanges rows; same position no-op without snapshot. Undo pops previous array. Summary SORTED iff displayed adjacent codes nondecreasing (string comparator; codes equal-width). No actual book organization, database, retrieval, shelving or export.

## Edge behavior

Position values one-based in host options. Selecting alone does not reorder, equal positions ignored, no automatic sort. Native bounds expected; actual code uses string comparison, suitable fixed three-digit tokens not general numeric sorting. No export or physical library service.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
