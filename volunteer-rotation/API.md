# Volunteer Rotation: native DOM surface

Existing selectors, native events and observed output define source interface, not runtime class or JS SDK.

Four fixed fictional named identities and weekday labels. Starting day selector shifts displayed day order without changing rotation offset; Rotate increments offset mod4. Reset restores offset0 and day value0. Summary rotation1–4. Held named runtime, no real people, volunteer assignment or schedule.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#day` | `HTMLSelectElement` |  |
| `#next` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#duties` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace generated children; re-query rather than retain stale nodes. Setting property alone does not dispatch wired native handler. Use compatible unique markup and independent document isolation.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](volunteer-rotation.js)
