# Reading Pace: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native number fields and range use input. Progress meter and summary numeric effective values may differ from raw fields that are out-of-bound/fractional. Read result and summary not just input; fields stay available. No automatic timer or account.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Effective clamp occurs locally without writing native inputs. Blank total→1, blank read→0, fractions floor. Pace positive native bounds assumed. Session estimate is abstract whole-count arithmetic, not a personalized schedule or actual reading time. No export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
