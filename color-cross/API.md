# Color Cross: native DOM API

[Source](index.html) · [Runtime](color-cross.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore earlier binary array |
| `#reset` | button; no declared attributes | click: restore fixed start/history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#cross` (div)
- `#status` (p) role=status

Fixed 3×3 binary puzzle initially cross of five lit squares. Click saves full array and toggles selected square plus orthogonal in-bounds neighbors (not diagonals or wrap). Summary SOLVED when all off else count BLUE. Undo restores prior snapshot; Restore fixed start and clears history. Decorative symbolic game only, not actual grid layout or control system.

Solved state still editable, every click toggles cross neighborhood. Undo restores whole snapshot including solved. Reset fixed arrangement, no randomization, physical layout, targeting or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
