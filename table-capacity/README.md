# Table Capacity

![Existing authorized source illustration](assets/table-capacity.webp)

Allocate fictional guests across tables with a seat limit and calculate unassigned guests.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native guests/tables/seats ranges distribute fictional count sequentially: each table max seats, later tables receive remaining until empty. Missing max(0,guests−tables×seats). Not balanced allocation, actual seating, event booking or safety capacity.

Table cards with filled/empty dots and unassigned total.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](table-capacity.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guests` | `HTMLInputElement` | type=range, min=1, max=40 |
| `#count` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#seats` | `HTMLInputElement` | type=range, min=2, max=8 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tables` | `HTMLDivElement` |  |
| `#missing` | `HTMLParagraphElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-table-capacity@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper/office demonstration only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/table-capacity-v0.1.0/brajesh31-dev-council-table-capacity-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
