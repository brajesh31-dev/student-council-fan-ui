# Library Map: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default A1 · Fiction. Select section value2 →A3 · Art. Select shelf value1 →B3 · Art, exactly one active square. Return section0 →B1 · Fiction. No real location or directions.

## Exact native interaction walkthrough

1. Select `#section` to `2`. Expect `#coordinate` text = `A3 · Art`.
2. Select `#shelf` to `1`. Expect `#coordinate` text = `B3 · Art`; `#floor span[data-active="true"]` text = `B3`.
3. Select `#section` to `0`. Expect `#coordinate` text = `B1 · Fiction`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native section and shelf values are index strings, labels differ. Row/column selection only points to toy square, no pathfinding, route optimization, geographic coordinate or access information. No real book location, personal data or export.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
