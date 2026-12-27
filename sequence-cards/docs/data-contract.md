# Sequence Cards: actual DOM state and data contract

[Implementation](../sequence-cards.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare toy sequence |
| `#reset` | button; no declared attributes | click: fixed sample plus blank verdict |

No native select options.

## Declared outputs

- `#summary` (span)
- `#sequence` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed fictional paper process labels, initial two pairs swapped relative to target. Up/Down swaps adjacent rows; first Up and last Down native disabled. Check compares exact array and writes CORRECT/TRY AGAIN. Moves do not recompute or clear verdict; Reset fixed initial order and blank summary. No actual document workflow, printing, filing requirement or external operation.

## Edge behavior

Raw swap relies on disabled bounds, do not bypass. Completed order editable. No undo except manual opposite move/reset. Fixed labels only, no publication/approval or professional workflow. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
