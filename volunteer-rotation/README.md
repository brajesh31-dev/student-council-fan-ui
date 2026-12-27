# Volunteer Rotation

![Existing authorized source illustration](assets/volunteer-rotation.webp)

Generate a rotating fictional duty schedule for four classmates without duplicate assignments on one day.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four fixed fictional named identities and weekday labels. Starting day selector shifts displayed day order without changing rotation offset; Rotate increments offset mod4. Reset restores offset0 and day value0. Summary rotation1–4. Held named runtime, no real people, volunteer assignment or schedule.

Four weekday cards with fictional associations.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](volunteer-rotation.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#day` | `HTMLSelectElement` |  |
| `#next` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#duties` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Held source-only due fixed named franchise runtime and/or artwork coupling. No strict package coordinate; authorized source/gallery unchanged.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper/office demonstration only.
