# Point Ledger

![Existing authorized source illustration](assets/point-ledger.webp)

Track a fictional 100-point stationery budget, reject spending above balance and reverse a transaction.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Fixed 100 invented points. Record requires trimmed nonempty item and integer amount1..remaining; duplicates separate, over-budget rejected. Accepted status Recorded fictionally; Undo pops last accepted and redraws, status may remain. No real finance, purchase or currency.

Mock ledger cards and remaining point text.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](point-ledger.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLInputElement` | maxlength=40 |
| `#amount` | `HTMLInputElement` | type=number, min=1, max=100 |
| `#spend` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ledger` | `HTMLDivElement` |  |
| `#balance` | `HTMLParagraphElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-point-ledger@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper/office demonstration only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/point-ledger-v0.1.0/brajesh31-dev-council-point-ledger-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
