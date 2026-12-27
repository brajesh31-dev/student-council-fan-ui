# Meeting Clock: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Four native ranges, sum three invented durations against model total. Result spare if total>=sum, overrun otherwise; equality zero spare. Independent controls, no actual timer, calendar or meeting coordination.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#total` | `HTMLInputElement` | type=range, min=20, max=90 |
| `#a` | `HTMLInputElement` | type=range, min=5, max=30 |
| `#b` | `HTMLInputElement` | type=range, min=5, max=45 |
| `#c` | `HTMLInputElement` | type=range, min=5, max=30 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#segments` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](meeting-clock.js)
