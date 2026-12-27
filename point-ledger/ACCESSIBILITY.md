# Accessibility: Point Ledger

Native labels and explicit buttons; Undo disabled empty; compare balance independent previous status.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLInputElement` | maxlength=40 |
| `#amount` | `HTMLInputElement` | type=number, min=1, max=100 |
| `#spend` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native keyboard semantics apply; summary separate from status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not full conformance certification.

[Markup](index.html) · [Styles](point-ledger.css) · [Testing](TESTING.md)
