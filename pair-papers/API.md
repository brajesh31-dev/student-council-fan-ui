# Pair Papers: native DOM API

[Source](index.html) · [Runtime](pair-papers.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear temporary reveal list |
| `#reset` | button; no declared attributes | click: clear shown and done arrays |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#pairs` (div)
- `#status` (p) role=status

Eight fixed decorative paper symbols, four matching pairs. Reveal first card, native disabled while shown. Second correct pair moves both to done and empties shown; mismatch remains open and every card disabled until Hide unmatched. Hide also available following one reveal. Reset same fixed deck. Summary matched pairs, no actual student assessment or score tracking.

Raw callback relies on native disabled state, do not force invalid activation. Mismatch does not clear on timer. Single reveal can be concealed. Reset fixed order, no shuffle, move/time count, external game or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
