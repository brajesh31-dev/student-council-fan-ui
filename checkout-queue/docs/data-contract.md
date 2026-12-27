# Checkout Queue: actual DOM state and data contract

[Implementation](../checkout-queue.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#book` | input; value=Garden Notes; maxlength=45 | read trimmed toy title on Join |
| `#add` | button; no declared attributes | click: append nonempty text |
| `#process` | button; no declared attributes | click: process first waiting |
| `#undo` | button; no declared attributes | click: restore latest processed to front |

No native select options.

## Declared outputs

- `#summary` (span)
- `#queue` (div)
- `#last` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private queue begins two fixed fictional titles. Join trims nonempty label and appends, duplicates allowed; field remains. Process shifts earliest waiting to processed history and updates Last processed text. Undo pops latest processed then prepends to queue, restoring order; it does not undo Join. Summary waiting count. No actual library checkout, student records, reservation, account or payment.

## Edge behavior

Blank title ignored, repeated labels allowed. FIFO process, LIFO undo into front. Undo history reflects processed only, not additions. Existing raw process/undo rely on native disabled constraints, do not bypass. No actual library, borrowing or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
