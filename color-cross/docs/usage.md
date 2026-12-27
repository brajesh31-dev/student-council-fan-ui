# Color Cross: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click center, five initial cross cells become off →SOLVED. Click center again →5 BLUE. Undo returns SOLVED and Reset returns5 BLUE with empty Undo. No real system behavior.

## Exact native interaction walkthrough

1. Click `#cross button:nth-child(5)`. Expect `#summary` text = `SOLVED`; `#cross button[aria-pressed="true"]` count = `0`.
2. Click `#cross button:nth-child(5)`. Expect `#summary` text = `5 BLUE`.
3. Click `#undo`. Expect `#summary` text = `SOLVED`.
4. Click `#reset`. Expect `#summary` text = `5 BLUE`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Solved state still editable, every click toggles cross neighborhood. Undo restores whole snapshot including solved. Reset fixed arrangement, no randomization, physical layout, targeting or export.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
