# Sequence Cards: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Check initial TRY AGAIN. Move second row Up, fourth row Up, Check CORRECT. Move first row Down; old CORRECT remains until Check, then TRY AGAIN. Reset clears summary. No real task performed.

## Exact native interaction walkthrough

1. Click `#check`. Expect `#summary` text = `TRY AGAIN`.
2. Click `#sequence .card:nth-child(2) button:first-of-type`. Expect `#summary` text = `TRY AGAIN`.
3. Click `#sequence .card:nth-child(4) button:first-of-type`. Expect `#summary` text = `TRY AGAIN`.
4. Click `#check`. Expect `#summary` text = `CORRECT`.
5. Click `#sequence .card:first-child button:nth-of-type(2)`. Expect `#summary` text = `CORRECT`.
6. Click `#check`. Expect `#summary` text = `TRY AGAIN`.
7. Click `#reset`. Expect `#summary` text = ``; `#sequence .card:first-child button:first-of-type` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Raw swap relies on disabled bounds, do not bypass. Completed order editable. No undo except manual opposite move/reset. Fixed labels only, no publication/approval or professional workflow. No export.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
