# Integrating Paper Estimator

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-paper-estimator@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](paper-estimator.css) and deferred [classic script](paper-estimator.js) once after required nodes exist. Isolate document/iframe rather than duplicate IDs; no runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#copies` | `HTMLInputElement` | type=number, min=1, max=1000 |
| `#per` | `HTMLSelectElement` |  |
| `#bundle` | `HTMLInputElement` | type=number, min=1, max=200 |

Copies and bundle fields derive floor and clamp1..max (1000/200), blank or zero coerces minimum1, raw editable values not rewritten. Copies per sheet1/2/4; sheets ceil copies/per, bundles ceil sheets/bundle. Stack renders at most12 sheets, summary unused copy slots. Fictional arithmetic, no actual procurement or print production.

Host persistence and real office services outside demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
