# Event Slots: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Trim nonempty event title, room/time native options. Reject duplicate room+time, distinct room same time allowed; no duration overlap check. Entries sorted by time, equal time retains insertion order; Remove exact object, duplicate title allowed. Status may persist after remove. No actual events, booking, messages or calendars.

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

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](event-slots.js)
