# Checkout Queue: native DOM API

[Source](index.html) · [Runtime](checkout-queue.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#book` | input; value=Garden Notes; maxlength=45 | read trimmed toy title on Join |
| `#add` | button; no declared attributes | click: append nonempty text |
| `#process` | button; no declared attributes | click: process first waiting |
| `#undo` | button; no declared attributes | click: restore latest processed to front |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#queue` (div)
- `#last` (div)
- `#status` (p) role=status

Private queue begins two fixed fictional titles. Join trims nonempty label and appends, duplicates allowed; field remains. Process shifts earliest waiting to processed history and updates Last processed text. Undo pops latest processed then prepends to queue, restoring order; it does not undo Join. Summary waiting count. No actual library checkout, student records, reservation, account or payment.

Blank title ignored, repeated labels allowed. FIFO process, LIFO undo into front. Undo history reflects processed only, not additions. Existing raw process/undo rely on native disabled constraints, do not bypass. No actual library, borrowing or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
