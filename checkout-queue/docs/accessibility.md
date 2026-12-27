# Checkout Queue: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native text and Join/Process/Undo persistent. Static numbered queue rows rebuilt; process disabled while none waiting, undo disabled no processed. Last processed text and count separate from title list. Standard keyboard use, no external records.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Blank title ignored, repeated labels allowed. FIFO process, LIFO undo into front. Undo history reflects processed only, not additions. Existing raw process/undo rely on native disabled constraints, do not bypass. No actual library, borrowing or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
