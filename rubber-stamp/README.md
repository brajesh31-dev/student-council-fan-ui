# Rubber Stamp

![Existing authorized source illustration](assets/rubber-stamp.webp)

Design a reversible decorative fictional office stamp with editable label, ink and rotation.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native literal label, ink actual hex and rotation range affect preview text/style. Reset exact label FILED, ink first option red and angle−8. Empty label allowed. Decorative stamp only, no official seal, authority, credential or export.

Text stamp preview with color and CSS rotation.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](rubber-stamp.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#label` | `HTMLInputElement` | maxlength=20 |
| `#ink` | `HTMLSelectElement` |  |
| `#rotate` | `HTMLInputElement` | type=range, min=-15, max=15 |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#stamp` | `HTMLDivElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-rubber-stamp@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper/office demonstration only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/rubber-stamp-v0.1.0/brajesh31-dev-council-rubber-stamp-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
