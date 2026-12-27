# Genre Index: actual DOM state and data contract

[Implementation](../genre-index.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#query` | input; type=search | input: literal lowercase title query |
| `#genre` | select; no declared attributes | input: exact genre filter |

- `#genre`: All (`All`), Art (`Art`), Science (`Science`), Stories (`Stories`)

## Declared outputs

- `#summary` (span)
- `#index` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Five fixed fictional title/category pairs. Search literal lowercased substring of title only; selected genre exact category or All. Intersection preserves original array order; summary visible matches. No actual library catalog, book retrieval, record or search network.

## Edge behavior

Search not trimmed and not category search (unless text in title); exact genre filter intersects. Empty string matches all titles in selected category; no free sorting, edited records or export. Fixed toy titles only.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
