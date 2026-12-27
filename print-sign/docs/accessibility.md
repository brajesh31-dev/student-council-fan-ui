# Print Sign: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native label/select inputs use input; chosen glyph and text summary independent of orientation style. Existing display static; fields persist. Screen reader may voice glyph differently; native option labels Right/Left/Ahead describe decorative choices. No actual directions.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Native direction option values are arrow symbols, not label words. Label can be blank, summary unchanged. The layout orientation changes CSS data attribute only; no readiness or sign correctness validation. No file download, print action or official signal.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
