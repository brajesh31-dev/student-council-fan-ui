# Reading Pace: native DOM API

[Source](index.html) · [Runtime](reading-pace.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#total` | input; type=number; min=1; max=1000; value=120 | input: effective clamped model total |
| `#read` | input; type=number; min=0; max=1000; value=45 | input: effective clamped read count |
| `#pace` | input; type=range; min=5; max=60; value=15 | input: positive fictional pages-per-session |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#progress` (progress)
- `#result` (p)
- `#status` (p) role=status

Native total/read numbers parsed, floored and clamped effective total1–1000 and read0–total. Pace native range5–60. Progress max total/value read; fictional sessions remaining ceil((total−read)/pace). Default120/45 pace15 gives5 sessions. Input values not rewritten to effective model. No actual learning pace assessment, student records, session scheduling or personal data.

Effective clamp occurs locally without writing native inputs. Blank total→1, blank read→0, fractions floor. Pace positive native bounds assumed. Session estimate is abstract whole-count arithmetic, not a personalized schedule or actual reading time. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
