# Desk Layout: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default3×4 gives12 DESKS and12 cells. Toggle aisle,9 DESKS but still12 spans (blank symbolic column). Set columns3, six desks and9 spans. Toggle aisle off →9. No real room planning.

## Exact native interaction walkthrough

1. Click `#aisle`. Expect `#summary` text = `9 DESKS`; `#desks span` count = `12`.
2. Fill `#cols` to `3`. Expect `#summary` text = `6 DESKS`; `#desks span` count = `9`.
3. Click `#aisle`. Expect `#summary` text = `9 DESKS`; `#desks span` count = `9`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

For even columns, blank index floor(c/2) selects later central column, not symmetric gap between actual desks. Column count includes blank slots, summary excludes. This is fixed symbolic drawing only, no room measurement, accessibility egress, engineering, booking or real layout guidance.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
