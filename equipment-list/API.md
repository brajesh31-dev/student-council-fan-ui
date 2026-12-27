# Equipment List: native DOM API

[Source](index.html) · [Runtime](equipment-list.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#item` | select; no declared attributes | read fictional category on Update |
| `#received` | input; type=number; min=0; max=30; value=4 | read bounded whole toy count |
| `#apply` | button; no declared attributes | click: replace category count if valid |
| `#reset` | button; no declared attributes | click: restore initial received values |

- `#item`: Clipboards (`Clipboards`), Markers (`Markers`), Folders (`Folders`)

Declared output nodes:

- `#summary` (span)
- `#equipment` (div)
- `#shortage` (p)
- `#status` (p) role=status

Three fixed fictional requested counts5,8,6 and received sample2,5,6. Update reads native item selection and whole received count0–30; replaces category received. Deficit=max(0,required−received), total sums positive deficits only, surplus never offsets another item. Reset restores initial received object not fields. No actual equipment inventory, procurement, finance, safety or material guidance.

Blank numeric string coerces0 valid; noninteger/negative/>30 ignored silently. Surpluses allowed, deficit clamps independently. Reset restores data not native selectors/current numeric field. No actual ordering, receiving, payment or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
