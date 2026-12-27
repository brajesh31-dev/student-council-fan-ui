# Accessibility: Committee Board

Generic Mark done/Reopen buttons repeat names, use card context; dynamic redraw may lose focus. Text priority/done separate from count.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#task` | `HTMLInputElement` | maxlength=55 |
| `#priority` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |
| `#board` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary separate from status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. These are review criteria, not full conformance certification.

[Markup](index.html) · [Styles](committee-board.css) · [Testing](TESTING.md)
