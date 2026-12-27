# Bulletin Agenda

![Existing authorized source illustration](assets/bulletin-agenda.webp)

Reorder illustrated agenda slips, tally fictional sample votes and switch the print layout. Undo each change.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four fixed invented agenda cards, reorder adjacent slots; each layout/counter/reorder snapshots order, per-card mock counters and layout. Undo restores snapshot; Reset restores four initial cards/counters, clears history; selected item ID not necessarily reset. Counter per item unbounded simple local sample arithmetic, no actual voting or decision. Fixed named franchise runtime and CSS portrait sprite held source-only.

Four illustrated slips and two presentation layouts.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](bulletin-agenda.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#format` | `HTMLSelectElement` |  |
| `#item` | `HTMLSelectElement` |  |
| `#yes` | `HTMLButtonElement` |  |
| `#no` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |
| `#agenda` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#agenda` | `HTMLDivElement` |  |
| `#votes` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Held source-only due fixed named franchise runtime and/or artwork coupling. No strict package coordinate; authorized source/gallery unchanged.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper/office demonstration only.
