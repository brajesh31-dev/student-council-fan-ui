# Checkout Queue: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Process default first item:1 WAITING. Process second:0, process disabled. Undo returns last processed to front and1 waiting. Undo again restores two initial entries and No processed cards. Add neutral Paper card, count3. No actual checkout.

## Exact native interaction walkthrough

1. Click `#process`. Expect `#summary` text = `1 WAITING`; `#last` text = `Last processed: Space Almanac`.
2. Click `#process`. Expect `#summary` text = `0 WAITING`; `#process` disabled = `True`.
3. Click `#undo`. Expect `#summary` text = `1 WAITING`; `#queue .card:first-child` text = `1. Paper Crafts`.
4. Click `#undo`. Expect `#summary` text = `2 WAITING`; `#undo` disabled = `True`; `#last` text = `No processed cards`.
5. Fill `#book` to `Paper card`. Expect `#summary` text = `2 WAITING`.
6. Click `#add`. Expect `#summary` text = `3 WAITING`; `#queue .card:last-child` text = `3. Paper card`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank title ignored, repeated labels allowed. FIFO process, LIFO undo into front. Undo history reflects processed only, not additions. Existing raw process/undo rely on native disabled constraints, do not bypass. No actual library, borrowing or export.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
