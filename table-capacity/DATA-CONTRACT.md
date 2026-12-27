# State and data: Table Capacity

Native guests/tables/seats ranges distribute fictional count sequentially: each table max seats, later tables receive remaining until empty. Missing max(0,guests−tables×seats). Not balanced allocation, actual seating, event booking or safety capacity.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tables` | `HTMLDivElement` |  |
| `#missing` | `HTMLParagraphElement` |  |

State ephemeral source closure/input/DOM only. No actual student records, finance, voting service, account, persistent store or external communication. Common helper definition not proof of wired export. Reload restores local state. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
