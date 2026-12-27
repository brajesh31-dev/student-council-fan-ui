# Equipment List: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default6 missing. Apply default Clipboards4 →4 missing. Set value30 for Clipboard →3 missing (Markers deficit). Blank received coerces0, Apply gives8 missing. Reset restores6. No real requisition or inventory record.

## Exact native interaction walkthrough

1. Click `#apply`. Expect `#shortage` text = `4 missing items`.
2. Fill `#received` to `30`. Expect `#shortage` text = `4 missing items`.
3. Click `#apply`. Expect `#shortage` text = `3 missing items`; `#equipment .card:first-child p` text = `FULFILLED`.
4. Fill `#received` to ``. Expect `#shortage` text = `3 missing items`.
5. Click `#apply`. Expect `#shortage` text = `8 missing items`.
6. Click `#reset`. Expect `#shortage` text = `6 missing items`; `#received` value = ``.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank numeric string coerces0 valid; noninteger/negative/>30 ignored silently. Surpluses allowed, deficit clamps independently. Reset restores data not native selectors/current numeric field. No actual ordering, receiving, payment or export.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
