# Print Sign: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default Landscape with right arrow. Choose Portrait, summary PORTRAIT and data-orientation Portrait. Select left glyph, preview arrow changes; input Paper display title. No actual event, instruction or navigation.

## Exact native interaction walkthrough

1. Select `#orientation` to `Portrait`. Expect `#summary` text = `PORTRAIT`; `#sign` attribute = `Portrait`.
2. Select `#direction` to `←`. Expect `#arrow` text = `←`.
3. Fill `#label` to `Paper display`. Expect `#sign-text` text = `Paper display`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native direction option values are arrow symbols, not label words. Label can be blank, summary unchanged. The layout orientation changes CSS data attribute only; no readiness or sign correctness validation. No file download, print action or official signal.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
