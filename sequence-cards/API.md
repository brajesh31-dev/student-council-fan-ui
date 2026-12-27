# Sequence Cards: native DOM API

[Source](index.html) · [Runtime](sequence-cards.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare toy sequence |
| `#reset` | button; no declared attributes | click: fixed sample plus blank verdict |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#sequence` (div)
- `#status` (p) role=status

Four fixed fictional paper process labels, initial two pairs swapped relative to target. Up/Down swaps adjacent rows; first Up and last Down native disabled. Check compares exact array and writes CORRECT/TRY AGAIN. Moves do not recompute or clear verdict; Reset fixed initial order and blank summary. No actual document workflow, printing, filing requirement or external operation.

Raw swap relies on disabled bounds, do not bypass. Completed order editable. No undo except manual opposite move/reset. Fixed labels only, no publication/approval or professional workflow. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
