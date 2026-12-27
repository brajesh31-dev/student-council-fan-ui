# Accessibility: Booth Map

Generated Squares include ordinal/current label and aria-pressed, redraw can lose focus; visible count independent.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#booth` | `HTMLSelectElement` |  |
| `#booths` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary separate from status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not full conformance certification.

[Markup](index.html) · [Styles](booth-map.css) · [Testing](TESTING.md)
