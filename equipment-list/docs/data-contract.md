# Equipment List: actual DOM state and data contract

[Implementation](../equipment-list.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#item` | select; no declared attributes | read fictional category on Update |
| `#received` | input; type=number; min=0; max=30; value=4 | read bounded whole toy count |
| `#apply` | button; no declared attributes | click: replace category count if valid |
| `#reset` | button; no declared attributes | click: restore initial received values |

- `#item`: Clipboards (`Clipboards`), Markers (`Markers`), Folders (`Folders`)

## Declared outputs

- `#summary` (span)
- `#equipment` (div)
- `#shortage` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three fixed fictional requested counts5,8,6 and received sample2,5,6. Update reads native item selection and whole received count0–30; replaces category received. Deficit=max(0,required−received), total sums positive deficits only, surplus never offsets another item. Reset restores initial received object not fields. No actual equipment inventory, procurement, finance, safety or material guidance.

## Edge behavior

Blank numeric string coerces0 valid; noninteger/negative/>30 ignored silently. Surpluses allowed, deficit clamps independently. Reset restores data not native selectors/current numeric field. No actual ordering, receiving, payment or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
