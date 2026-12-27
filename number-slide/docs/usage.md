# Number Slide: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Initial Tile8 is adjacent last position, select →SOLVED and1 moves. After solve, click former tile8 now position8 adjacent blank to move back →IN PROGRESS,2 moves. Restore returns0 and initial. No actual score service.

## Exact native interaction walkthrough

1. Click `#tiles button:last-child`. Expect `#summary` text = `SOLVED`; `#moves` text = `1 moves`.
2. Click `#tiles button:nth-child(8)`. Expect `#summary` text = `IN PROGRESS`; `#moves` text = `2 moves`.
3. Click `#reset`. Expect `#summary` text = `IN PROGRESS`; `#moves` text = `0 moves`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Raw callback does not independently validate disabled constraints, do not bypass. Solved board remains movable because disabled only adjacency/blank. Restore fixed sample, no Undo. Count accepted clicks only. No actual competition, export or media.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
