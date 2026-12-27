# Accessibility: Paper Estimator

Native labels and explicit result; visible stack cap means count may exceed drawn sheets; use text, not picture count.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#copies` | `HTMLInputElement` | type=number, min=1, max=1000 |
| `#per` | `HTMLSelectElement` |  |
| `#bundle` | `HTMLInputElement` | type=number, min=1, max=200 |

Native keyboard semantics apply; summary separate from status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not full conformance certification.

[Markup](index.html) · [Styles](paper-estimator.css) · [Testing](TESTING.md)
