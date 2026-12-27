# Booth Map: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Six fictional square slots. Click empty places selected unique booth label if nowhere else; duplicate rejected; click occupied clears irrespective of current selection. Reset clears, prior error status may remain. No actual market booth, space allocation or route.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#booth` | `HTMLSelectElement` |  |
| `#booths` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#booths` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](booth-map.js)
