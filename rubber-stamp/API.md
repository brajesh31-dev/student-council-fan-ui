# Rubber Stamp: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Native literal label, ink actual hex and rotation range affect preview text/style. Reset exact label FILED, ink first option red and angle−8. Empty label allowed. Decorative stamp only, no official seal, authority, credential or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#label` | `HTMLInputElement` | maxlength=20 |
| `#ink` | `HTMLSelectElement` |  |
| `#rotate` | `HTMLInputElement` | type=range, min=-15, max=15 |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stamp` | `HTMLDivElement` |  |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](rubber-stamp.js)
