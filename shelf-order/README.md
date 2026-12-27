# Shelf Order

![Original fan-inspired decorative folio illustration](assets/shelf-order.webp)

Sort fictional books by call number, compare the current shelf order and undo individual swaps.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four fixed fictional code/title pairs initially codes300,100,400,200. Swap reads two native one-based position values, converts indices and exchanges rows; same position no-op without snapshot. Undo pops previous array. Summary SORTED iff displayed adjacent codes nondecreasing (string comparator; codes equal-width). No actual book organization, database, retrieval, shelving or export.

## Worked interaction

Default swap positions1 and2: first100, order still incorrect. Swap2 and4 ->100,200,400,300. Swap3 and4 ->SORTED. Undo previous →OUT OF ORDER. Same-position swap ignores without history. Reload fixed sample.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](shelf-order.js), [stylesheet](shelf-order.css) and its source illustration path. This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/council-shelf-order@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/shelf-order-v0.1.0/brajesh31-dev-council-shelf-order-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
