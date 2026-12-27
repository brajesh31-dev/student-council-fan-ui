# Equipment List: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native select/number and Update/Reset persistent. Static cards show received/required and missing/FULFILLED; text shortage separate, #summary unchanged. Field entry not applied until Update. No validation status for invalid update.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Blank numeric string coerces0 valid; noninteger/negative/>30 ignored silently. Surpluses allowed, deficit clamps independently. Reset restores data not native selectors/current numeric field. No actual ordering, receiving, payment or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
