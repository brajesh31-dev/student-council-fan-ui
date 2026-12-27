# Reading Pace: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default45/120 PAGES,5 sessions remaining. Set total30 while read45, effective30/30 and0 sessions. Change total60, read original45 becomes effective45/60, one session. Set read blank, effective0/60, four sessions. No actual reading advice.

## Exact native interaction walkthrough

1. Fill `#total` to `30`. Expect `#summary` text = `30/30 PAGES`; `#result` text = `0 sessions remaining`; `#read` value = `45`.
2. Fill `#total` to `60`. Expect `#summary` text = `45/60 PAGES`; `#result` text = `1 sessions remaining`.
3. Fill `#read` to ``. Expect `#summary` text = `0/60 PAGES`; `#result` text = `4 sessions remaining`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Effective clamp occurs locally without writing native inputs. Blank total→1, blank read→0, fractions floor. Pace positive native bounds assumed. Session estimate is abstract whole-count arithmetic, not a personalized schedule or actual reading time. No export.

This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
