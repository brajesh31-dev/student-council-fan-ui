# Equipment List

![Original fan-inspired decorative folio illustration](assets/equipment-list.webp)

Check fictional equipment quantities against requested quantities, calculate deficits and mark fulfilled.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Three fixed fictional requested counts5,8,6 and received sample2,5,6. Update reads native item selection and whole received count0–30; replaces category received. Deficit=max(0,required−received), total sums positive deficits only, surplus never offsets another item. Reset restores initial received object not fields. No actual equipment inventory, procurement, finance, safety or material guidance.

## Worked interaction

Default6 missing. Apply default Clipboards4 →4 missing. Set value30 for Clipboard →3 missing (Markers deficit). Blank received coerces0, Apply gives8 missing. Reset restores6. No real requisition or inventory record.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](equipment-list.js), [stylesheet](equipment-list.css) and its source illustration path. This is a fictional independent school stationery and decorative model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/council-equipment-list@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; public GitHub version verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/equipment-list-v0.1.0/brajesh31-dev-council-equipment-list-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
