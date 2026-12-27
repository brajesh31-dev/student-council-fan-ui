# Desk Layout

![Original fan-inspired decorative folio illustration](assets/desk-layout.webp)

Adjust a schematic fictional classroom desk arrangement and count empty positions using row, column and aisle toggles.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Native row and column values2–5 create r×c static symbolic spans. With aisle checked, one column per row at index floor(c/2) is blank. Summary desk count r*(c−1 if aisle else c). No actual dimensions, seating, facility, school layout, accessibility compliance, floor plan or navigation.

## Worked interaction

Default3×4 gives12 DESKS and12 cells. Toggle aisle,9 DESKS but still12 spans (blank symbolic column). Set columns3, six desks and9 spans. Toggle aisle off →9. No real room planning.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](desk-layout.js), [stylesheet](desk-layout.css) and its source illustration path. This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/council-desk-layout@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/desk-layout-v0.1.0/brajesh31-dev-council-desk-layout-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
