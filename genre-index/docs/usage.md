# Genre Index: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Choose Art:2 matches. Enter paper: both Art titles still match. Choose Science while query remains paper:0. Clear query gives2 Science titles. No actual catalog.

## Exact native interaction walkthrough

1. Select `#genre` to `Art`. Expect `#summary` text = `2 MATCHES`.
2. Fill `#query` to `paper`. Expect `#summary` text = `2 MATCHES`.
3. Select `#genre` to `Science`. Expect `#summary` text = `0 MATCHES`; `#index .card` count = `0`.
4. Fill `#query` to ``. Expect `#summary` text = `2 MATCHES`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Search not trimmed and not category search (unless text in title); exact genre filter intersects. Empty string matches all titles in selected category; no free sorting, edited records or export. Fixed toy titles only.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
