# Color Cross: actual DOM state and data contract

[Implementation](../color-cross.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore earlier binary array |
| `#reset` | button; no declared attributes | click: restore fixed start/history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#cross` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed 3×3 binary puzzle initially cross of five lit squares. Click saves full array and toggles selected square plus orthogonal in-bounds neighbors (not diagonals or wrap). Summary SOLVED when all off else count BLUE. Undo restores prior snapshot; Restore fixed start and clears history. Decorative symbolic game only, not actual grid layout or control system.

## Edge behavior

Solved state still editable, every click toggles cross neighborhood. Undo restores whole snapshot including solved. Reset fixed arrangement, no randomization, physical layout, targeting or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
