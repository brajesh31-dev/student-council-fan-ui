# Number Slide: actual DOM state and data contract

[Implementation](../number-slide.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: restore fixed board and zero moves |

No native select options.

## Declared outputs

- `#summary` (span)
- `#tiles` (div)
- `#moves` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed 3×3 sliding puzzle initial1,2,3,4,5,6,7,blank,8. Native buttons disabled if blank or not orthogonally adjacent to blank. Accepted click swaps chosen index and blank then increments move count. Summary SOLVED exact order1…8,blank; solved stays editable. Restore resets fixed sample and counter. No undo, randomization or external scoring.

## Edge behavior

Raw callback does not independently validate disabled constraints, do not bypass. Solved board remains movable because disabled only adjacency/blank. Restore fixed sample, no Undo. Count accepted clicks only. No actual competition, export or media.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
