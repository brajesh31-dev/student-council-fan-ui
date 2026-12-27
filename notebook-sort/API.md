# Notebook Sort: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Four fixed mock supply tuples. Sort name locale or ascending quantity; Low stock only filters strict <5. Source unchanged, no actual inventory or commerce. Checkbox and sort both native input handlers.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#sort` | `HTMLSelectElement` |  |
| `#low` | `HTMLInputElement` | type=checkbox |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stock` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](notebook-sort.js)
