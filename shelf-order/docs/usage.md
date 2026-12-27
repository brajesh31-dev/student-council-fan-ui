# Shelf Order: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default swap positions1 and2: first100, order still incorrect. Swap2 and4 ->100,200,400,300. Swap3 and4 ->SORTED. Undo previous →OUT OF ORDER. Same-position swap ignores without history. Reload fixed sample.

## Exact native interaction walkthrough

1. Click `#swap`. Expect `#shelf .card:first-child` text = `1. 100 · Stars`.
2. Select `#a` to `2`. Expect `#summary` text = `OUT OF ORDER`.
3. Select `#b` to `4`. Expect `#summary` text = `OUT OF ORDER`.
4. Click `#swap`. Expect `#summary` text = `OUT OF ORDER`.
5. Select `#a` to `3`. Expect `#summary` text = `OUT OF ORDER`.
6. Click `#swap`. Expect `#summary` text = `SORTED`.
7. Click `#undo`. Expect `#summary` text = `OUT OF ORDER`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Position values one-based in host options. Selecting alone does not reorder, equal positions ignored, no automatic sort. Native bounds expected; actual code uses string comparison, suitable fixed three-digit tokens not general numeric sorting. No export or physical library service.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
