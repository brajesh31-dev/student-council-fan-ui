# Paper Estimator

![Existing authorized source illustration](assets/paper-estimator.webp)

Calculate required sheets, leftovers and bundles from print count and copies per sheet.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Copies and bundle fields derive floor and clamp1..max (1000/200), blank or zero coerces minimum1, raw editable values not rewritten. Copies per sheet1/2/4; sheets ceil copies/per, bundles ceil sheets/bundle. Stack renders at most12 sheets, summary unused copy slots. Fictional arithmetic, no actual procurement or print production.

Up to twelve decorative paper sheets and exact counts.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](paper-estimator.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#copies` | `HTMLInputElement` | type=number, min=1, max=1000 |
| `#per` | `HTMLSelectElement` |  |
| `#bundle` | `HTMLInputElement` | type=number, min=1, max=200 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stack` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-paper-estimator@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper/office demonstration only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/paper-estimator-v0.1.0/brajesh31-dev-council-paper-estimator-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
