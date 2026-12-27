# State and data: Point Ledger

Fixed 100 invented points. Record requires trimmed nonempty item and integer amount1..remaining; duplicates separate, over-budget rejected. Accepted status Recorded fictionally; Undo pops last accepted and redraws, status may remain. No real finance, purchase or currency.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ledger` | `HTMLDivElement` |  |
| `#balance` | `HTMLParagraphElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State ephemeral source closure/input/DOM only. No actual student records, finance, voting service, account, persistent store or external communication. Common helper definition not proof of wired export. Reload restores local state. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
