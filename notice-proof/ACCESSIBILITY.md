# Accessibility: Notice Proof

Native title/body/limit labels, readable headline/metrics/summary; READY not external action.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=80 |
| `#text` | `HTMLTextAreaElement` | maxlength=300 |
| `#limit` | `HTMLInputElement` | type=range, min=20, max=200 |

Native keyboard semantics apply; summary separate from status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not full conformance certification.

[Markup](index.html) · [Styles](notice-proof.css) · [Testing](TESTING.md)
