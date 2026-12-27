# Notice Proof

![Existing authorized source illustration](assets/notice-proof.webp)

Compose a fictional notice, count words and characters and flag empty title or text over a chosen limit.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Title trimmed or Untitled; body mirrored raw literal text. Metrics uses raw length only when body trimmed nonempty, otherwise zero words and zero chars even if spaces. Summary title missing first, otherwise raw body.length>limit over, else READY; empty body can be READY. No publishing/communications or student records.

Literal notice proof and text metrics.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](notice-proof.js) uses native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and outputs

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=80 |
| `#text` | `HTMLTextAreaElement` | maxlength=300 |
| `#limit` | `HTMLInputElement` | type=range, min=20, max=200 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#headline` | `HTMLHeadingElement` |  |
| `#copy` | `HTMLParagraphElement` |  |
| `#metrics` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-notice-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign paper/office demonstration only.

### Versioned release download

[Download the exact original-code archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/notice-proof-v0.1.0/brajesh31-dev-council-notice-proof-0.1.0.tgz). Verify its SHA-256 against the [verified inventory](../docs/STAGING-GITHUB.md), then install the local archive with scripts disabled. GitHub Packages registry installation may require authentication; release downloads are a separate public route. Public npm remains unsubmitted.
