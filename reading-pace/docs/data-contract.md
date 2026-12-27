# Reading Pace: actual DOM state and data contract

[Implementation](../reading-pace.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#total` | input; type=number; min=1; max=1000; value=120 | input: effective clamped model total |
| `#read` | input; type=number; min=0; max=1000; value=45 | input: effective clamped read count |
| `#pace` | input; type=range; min=5; max=60; value=15 | input: positive fictional pages-per-session |

No native select options.

## Declared outputs

- `#summary` (span)
- `#progress` (progress)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native total/read numbers parsed, floored and clamped effective total1–1000 and read0–total. Pace native range5–60. Progress max total/value read; fictional sessions remaining ceil((total−read)/pace). Default120/45 pace15 gives5 sessions. Input values not rewritten to effective model. No actual learning pace assessment, student records, session scheduling or personal data.

## Edge behavior

Effective clamp occurs locally without writing native inputs. Blank total→1, blank read→0, fractions floor. Pace positive native bounds assumed. Session estimate is abstract whole-count arithmetic, not a personalized schedule or actual reading time. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
