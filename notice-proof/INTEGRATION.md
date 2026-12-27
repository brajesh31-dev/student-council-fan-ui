# Integrating Notice Proof

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-notice-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](notice-proof.css) and deferred [classic script](notice-proof.js) once after required nodes exist. Isolate document/iframe rather than duplicate IDs; no runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=80 |
| `#text` | `HTMLTextAreaElement` | maxlength=300 |
| `#limit` | `HTMLInputElement` | type=range, min=20, max=200 |

Title trimmed or Untitled; body mirrored raw literal text. Metrics uses raw length only when body trimmed nonempty, otherwise zero words and zero chars even if spaces. Summary title missing first, otherwise raw body.length>limit over, else READY; empty body can be READY. No publishing/communications or student records.

Host persistence and real office services outside demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
