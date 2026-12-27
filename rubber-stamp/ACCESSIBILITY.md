# Accessibility: Rubber Stamp

Native labels and literal text, ink and angle controls accessible rather than reading decoration.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#label` | `HTMLInputElement` | maxlength=20 |
| `#ink` | `HTMLSelectElement` |  |
| `#rotate` | `HTMLInputElement` | type=range, min=-15, max=15 |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary separate from status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not full conformance certification.

[Markup](index.html) · [Styles](rubber-stamp.css) · [Testing](TESTING.md)
