# Desk Layout: native DOM API

[Source](index.html) · [Runtime](desk-layout.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#rows` | input; type=range; min=2; max=5; value=3 | input: toy grid height |
| `#cols` | input; type=range; min=2; max=5; value=4 | input: toy grid width |
| `#aisle` | input; type=checkbox | input: blank column toggle |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#desks` (div)
- `#status` (p) role=status

Native row and column values2–5 create r×c static symbolic spans. With aisle checked, one column per row at index floor(c/2) is blank. Summary desk count r*(c−1 if aisle else c). No actual dimensions, seating, facility, school layout, accessibility compliance, floor plan or navigation.

For even columns, blank index floor(c/2) selects later central column, not symmetric gap between actual desks. Column count includes blank slots, summary excludes. This is fixed symbolic drawing only, no room measurement, accessibility egress, engineering, booking or real layout guidance.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
