# Event Slots

![Existing authorized source illustration](assets/event-slots.webp)

Reserve a fictional room and time for an event, prevent overlaps, and remove entries.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Trim nonempty event title, room/time native options. Reject duplicate room+time, distinct room same time allowed; no duration overlap check. Entries sorted by time, equal time retains insertion order; Remove exact object, duplicate title allowed. Status may persist after remove. No actual events, booking, messages or calendars.

Chronological mock room/time cards.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](event-slots.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=45 |
| `#room` | `HTMLSelectElement` |  |
| `#time` | `HTMLSelectElement` |  |
| `#reserve` | `HTMLButtonElement` |  |
| `#events` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#events` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Proposed strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; actual publication pending, public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-event-slots@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper/office demonstration only.
