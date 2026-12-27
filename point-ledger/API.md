# Point Ledger: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Fixed 100 invented points. Record requires trimmed nonempty item and integer amount1..remaining; duplicates separate, over-budget rejected. Accepted status Recorded fictionally; Undo pops last accepted and redraws, status may remain. No real finance, purchase or currency.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLInputElement` | maxlength=40 |
| `#amount` | `HTMLInputElement` | type=number, min=1, max=100 |
| `#spend` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ledger` | `HTMLDivElement` |  |
| `#balance` | `HTMLParagraphElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](point-ledger.js)
