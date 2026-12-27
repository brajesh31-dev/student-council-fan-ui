# Accessibility: Table Capacity

Labelled ranges and numeric table occupancy/unassigned text; glyph counts decorative.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guests` | `HTMLInputElement` | type=range, min=1, max=40 |
| `#count` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#seats` | `HTMLInputElement` | type=range, min=2, max=8 |

Native keyboard semantics apply; summary separate from status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not full conformance certification.

[Markup](index.html) · [Styles](table-capacity.css) · [Testing](TESTING.md)
