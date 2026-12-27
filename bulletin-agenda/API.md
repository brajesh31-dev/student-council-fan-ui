# Bulletin Agenda: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Four fixed invented agenda cards, reorder adjacent slots; each layout/counter/reorder snapshots order, per-card mock counters and layout. Undo restores snapshot; Reset restores four initial cards/counters, clears history; selected item ID not necessarily reset. Counter per item unbounded simple local sample arithmetic, no actual voting or decision. Fixed named franchise runtime and CSS portrait sprite held source-only.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#format` | `HTMLSelectElement` |  |
| `#item` | `HTMLSelectElement` |  |
| `#yes` | `HTMLButtonElement` |  |
| `#no` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |
| `#agenda` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#agenda` | `HTMLDivElement` |  |
| `#votes` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](bulletin-agenda.js)
