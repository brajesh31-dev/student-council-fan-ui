# Library Map: native DOM API

[Source](index.html) · [Runtime](library-map.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#section` | select; no declared attributes | change: selected toy column value |
| `#shelf` | select; no declared attributes | change: selected toy row value |

- `#section`: Fiction (`0`), Science (`1`), Art (`2`)
- `#shelf`: A (`0`), B (`1`), C (`2`)

Declared output nodes:

- `#summary` (span)
- `#floor` (div)
- `#coordinate` (p)
- `#status` (p) role=status

Two native options store indices0–2: fictional section column and shelf row. Render fixed nine labelled spans A1…C3, active data attribute for selected index. Text coordinate label and selected section. This is a toy schematic of local squares only, not actual library, floor plan, navigation, location, targeting or routing.

Native section and shelf values are index strings, labels differ. Row/column selection only points to toy square, no pathfinding, route optimization, geographic coordinate or access information. No real book location, personal data or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
