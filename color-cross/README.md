# Color Cross

![Original fan-inspired decorative folio illustration](assets/color-cross.webp)

Toggle a tile and its orthogonal neighbors in a deterministic color puzzle; undo individual moves.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Fixed 3×3 binary puzzle initially cross of five lit squares. Click saves full array and toggles selected square plus orthogonal in-bounds neighbors (not diagonals or wrap). Summary SOLVED when all off else count BLUE. Undo restores prior snapshot; Restore fixed start and clears history. Decorative symbolic game only, not actual grid layout or control system.

## Worked interaction

Click center, five initial cross cells become off →SOLVED. Click center again →5 BLUE. Undo returns SOLVED and Reset returns5 BLUE with empty Undo. No real system behavior.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](color-cross.js), [stylesheet](color-cross.css) and its source illustration path. This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/council-color-cross@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/color-cross-v0.1.0/brajesh31-dev-council-color-cross-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
