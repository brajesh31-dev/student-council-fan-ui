# State and data: Volunteer Rotation

Four fixed fictional named identities and weekday labels. Starting day selector shifts displayed day order without changing rotation offset; Rotate increments offset mod4. Reset restores offset0 and day value0. Summary rotation1–4. Held named runtime, no real people, volunteer assignment or schedule.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#duties` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State ephemeral source closure/input/DOM only. No actual student records, finance, voting service, account, persistent store or external communication. Common helper definition not proof of wired export. Reload restores local state. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
