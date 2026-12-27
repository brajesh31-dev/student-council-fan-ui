# Newsletter Grid: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Three fixed section titles, column choice changes CSS grid width, not contents. Move selected to front, unique array preserved; no-op already first. Cards COL ordinal means sequence position, not CSS column index. There is no reset except reload, no actual newsletter publication or message.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#columns` | `HTMLSelectElement` |  |
| `#section` | `HTMLSelectElement` |  |
| `#move` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#newsletter` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](newsletter-grid.js)
