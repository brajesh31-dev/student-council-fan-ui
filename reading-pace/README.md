# Reading Pace

![Original fan-inspired decorative folio illustration](assets/reading-pace.webp)

Estimate remaining fictional book-reading sessions from pages read and pages per session.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Native total/read numbers parsed, floored and clamped effective total1–1000 and read0–total. Pace native range5–60. Progress max total/value read; fictional sessions remaining ceil((total−read)/pace). Default120/45 pace15 gives5 sessions. Input values not rewritten to effective model. No actual learning pace assessment, student records, session scheduling or personal data.

## Worked interaction

Default45/120 PAGES,5 sessions remaining. Set total30 while read45, effective30/30 and0 sessions. Change total60, read original45 becomes effective45/60, one session. Set read blank, effective0/60, four sessions. No actual reading advice.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](reading-pace.js), [stylesheet](reading-pace.css) and its source illustration path. This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/council-reading-pace@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/reading-pace-v0.1.0/brajesh31-dev-council-reading-pace-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
