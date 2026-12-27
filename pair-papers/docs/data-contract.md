# Pair Papers: actual DOM state and data contract

[Implementation](../pair-papers.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#hide` | button; no declared attributes | click: clear temporary reveal list |
| `#reset` | button; no declared attributes | click: clear shown and done arrays |

No native select options.

## Declared outputs

- `#summary` (span)
- `#pairs` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Eight fixed decorative paper symbols, four matching pairs. Reveal first card, native disabled while shown. Second correct pair moves both to done and empties shown; mismatch remains open and every card disabled until Hide unmatched. Hide also available following one reveal. Reset same fixed deck. Summary matched pairs, no actual student assessment or score tracking.

## Edge behavior

Raw callback relies on native disabled state, do not force invalid activation. Mismatch does not clear on timer. Single reveal can be concealed. Reset fixed order, no shuffle, move/time count, external game or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
