# Shelf Order: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled position selects and Swap/Undo persistent; static ordered cards rebuilt. Summary compares code ordering, not title/personal records. Undo native disabled empty; no arbitrary drag controls.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Position values one-based in host options. Selecting alone does not reorder, equal positions ignored, no automatic sort. Native bounds expected; actual code uses string comparison, suitable fixed three-digit tokens not general numeric sorting. No export or physical library service.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
