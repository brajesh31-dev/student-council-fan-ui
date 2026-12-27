# Accessibility: Meeting Clock

Labelled ranges and rows with minutes; text spare/overrun independent, no live elapsed time.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#total` | `HTMLInputElement` | type=range, min=20, max=90 |
| `#a` | `HTMLInputElement` | type=range, min=5, max=30 |
| `#b` | `HTMLInputElement` | type=range, min=5, max=45 |
| `#c` | `HTMLInputElement` | type=range, min=5, max=30 |

Native keyboard semantics apply; summary separate from status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not full conformance certification.

[Markup](index.html) · [Styles](meeting-clock.css) · [Testing](TESTING.md)
