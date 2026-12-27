# Pair Papers: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Reveal first and sixth →1/4 PAIRS. Reveal second and third mismatch, all8 disabled. Hide clears temporary pair and preserves matching pair disabled. Reset zero and all hidden. No actual paper records.

## Exact native interaction walkthrough

1. Click `#pairs button:first-child`. Expect `#hide` disabled = `False`.
2. Click `#pairs button:nth-child(6)`. Expect `#summary` text = `1/4 PAIRS`; `#hide` disabled = `True`.
3. Click `#pairs button:nth-child(2)`. Expect `#hide` disabled = `False`.
4. Click `#pairs button:nth-child(3)`. Expect `#pairs button:disabled` count = `8`.
5. Click `#hide`. Expect `#summary` text = `1/4 PAIRS`; `#pairs button:disabled` count = `2`.
6. Click `#reset`. Expect `#summary` text = `0/4 PAIRS`; `#pairs button:disabled` count = `0`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Raw callback relies on native disabled state, do not force invalid activation. Mismatch does not clear on timer. Single reveal can be concealed. Reset fixed order, no shuffle, move/time count, external game or export.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
