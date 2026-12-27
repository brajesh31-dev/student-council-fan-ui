# Meeting Clock

![Existing authorized source illustration](assets/meeting-clock.webp)

Allocate fictional meeting minutes to discussion categories and show spare time or overrun.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four native ranges, sum three invented durations against model total. Result spare if total>=sum, overrun otherwise; equality zero spare. Independent controls, no actual timer, calendar or meeting coordination.

Three time-allocation rows and total/target summary.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](meeting-clock.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#total` | `HTMLInputElement` | type=range, min=20, max=90 |
| `#a` | `HTMLInputElement` | type=range, min=5, max=30 |
| `#b` | `HTMLInputElement` | type=range, min=5, max=45 |
| `#c` | `HTMLInputElement` | type=range, min=5, max=30 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#segments` | `HTMLDivElement` |  |
| `#result` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-meeting-clock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper/office demonstration only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/meeting-clock-v0.1.0/brajesh31-dev-council-meeting-clock-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
