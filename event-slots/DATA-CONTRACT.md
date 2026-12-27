# State and data: Event Slots

Trim nonempty event title, room/time native options. Reject duplicate room+time, distinct room same time allowed; no duration overlap check. Entries sorted by time, equal time retains insertion order; Remove exact object, duplicate title allowed. Status may persist after remove. No actual events, booking, messages or calendars.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#events` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State ephemeral source closure/input/DOM only. No actual student records, finance, voting service, account, persistent store or external communication. Common helper definition not proof of wired export. Reload restores local state. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
