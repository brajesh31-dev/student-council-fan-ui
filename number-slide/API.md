# Number Slide: native DOM API

[Source](index.html) · [Runtime](number-slide.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#reset` | button; no declared attributes | click: restore fixed board and zero moves |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#tiles` (div)
- `#moves` (p)
- `#status` (p) role=status

Fixed 3×3 sliding puzzle initial1,2,3,4,5,6,7,blank,8. Native buttons disabled if blank or not orthogonally adjacent to blank. Accepted click swaps chosen index and blank then increments move count. Summary SOLVED exact order1…8,blank; solved stays editable. Restore resets fixed sample and counter. No undo, randomization or external scoring.

Raw callback does not independently validate disabled constraints, do not bypass. Solved board remains movable because disabled only adjacency/blank. Restore fixed sample, no Undo. Count accepted clicks only. No actual competition, export or media.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
