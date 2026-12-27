# Committee Board: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Initial two tasks, one Urgent and one Routine, complete flags false. Add trimmed nonempty title with priority, duplicates allowed. Render urgent before routine even when done, stable input order within priority. Mark done/Reopen toggles task; Clear finished removes completed only. Summary counts unfinished urgent, not all tasks. No real student/work records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#task` | `HTMLInputElement` | maxlength=55 |
| `#priority` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |
| `#board` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#board` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](committee-board.js)
