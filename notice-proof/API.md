# Notice Proof: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Title trimmed or Untitled; body mirrored raw literal text. Metrics uses raw length only when body trimmed nonempty, otherwise zero words and zero chars even if spaces. Summary title missing first, otherwise raw body.length>limit over, else READY; empty body can be READY. No publishing/communications or student records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=80 |
| `#text` | `HTMLTextAreaElement` | maxlength=300 |
| `#limit` | `HTMLInputElement` | type=range, min=20, max=200 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#headline` | `HTMLHeadingElement` |  |
| `#copy` | `HTMLParagraphElement` |  |
| `#metrics` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](notice-proof.js)
