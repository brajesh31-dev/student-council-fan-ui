# Paper Estimator: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Copies and bundle fields derive floor and clamp1..max (1000/200), blank or zero coerces minimum1, raw editable values not rewritten. Copies per sheet1/2/4; sheets ceil copies/per, bundles ceil sheets/bundle. Stack renders at most12 sheets, summary unused copy slots. Fictional arithmetic, no actual procurement or print production.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#copies` | `HTMLInputElement` | type=number, min=1, max=1000 |
| `#per` | `HTMLSelectElement` |  |
| `#bundle` | `HTMLInputElement` | type=number, min=1, max=200 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stack` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](paper-estimator.js)
