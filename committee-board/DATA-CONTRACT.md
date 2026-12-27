# State and data: Committee Board

Initial two tasks, one Urgent and one Routine, complete flags false. Add trimmed nonempty title with priority, duplicates allowed. Render urgent before routine even when done, stable input order within priority. Mark done/Reopen toggles task; Clear finished removes completed only. Summary counts unfinished urgent, not all tasks. No real student/work records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State ephemeral source closure/input/DOM only. No actual student records, finance, voting service, account, persistent store or external communication. Common helper definition not proof of wired export. Reload restores local state. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
