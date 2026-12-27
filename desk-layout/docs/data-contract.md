# Desk Layout: actual DOM state and data contract

[Implementation](../desk-layout.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#rows` | input; type=range; min=2; max=5; value=3 | input: toy grid height |
| `#cols` | input; type=range; min=2; max=5; value=4 | input: toy grid width |
| `#aisle` | input; type=checkbox | input: blank column toggle |

No native select options.

## Declared outputs

- `#summary` (span)
- `#desks` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native row and column values2–5 create r×c static symbolic spans. With aisle checked, one column per row at index floor(c/2) is blank. Summary desk count r*(c−1 if aisle else c). No actual dimensions, seating, facility, school layout, accessibility compliance, floor plan or navigation.

## Edge behavior

For even columns, blank index floor(c/2) selects later central column, not symmetric gap between actual desks. Column count includes blank slots, summary excludes. This is fixed symbolic drawing only, no room measurement, accessibility egress, engineering, booking or real layout guidance.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
