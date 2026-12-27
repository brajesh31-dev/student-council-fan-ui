# Table Capacity: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Native guests/tables/seats ranges distribute fictional count sequentially: each table max seats, later tables receive remaining until empty. Missing max(0,guests−tables×seats). Not balanced allocation, actual seating, event booking or safety capacity.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guests` | `HTMLInputElement` | type=range, min=1, max=40 |
| `#count` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#seats` | `HTMLInputElement` | type=range, min=2, max=8 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tables` | `HTMLDivElement` |  |
| `#missing` | `HTMLParagraphElement` |  |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](table-capacity.js)
