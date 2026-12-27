# Library Map: actual DOM state and data contract

[Implementation](../library-map.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#section` | select; no declared attributes | change: selected toy column value |
| `#shelf` | select; no declared attributes | change: selected toy row value |

- `#section`: Fiction (`0`), Science (`1`), Art (`2`)
- `#shelf`: A (`0`), B (`1`), C (`2`)

## Declared outputs

- `#summary` (span)
- `#floor` (div)
- `#coordinate` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two native options store indices0–2: fictional section column and shelf row. Render fixed nine labelled spans A1…C3, active data attribute for selected index. Text coordinate label and selected section. This is a toy schematic of local squares only, not actual library, floor plan, navigation, location, targeting or routing.

## Edge behavior

Native section and shelf values are index strings, labels differ. Row/column selection only points to toy square, no pathfinding, route optimization, geographic coordinate or access information. No real book location, personal data or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
