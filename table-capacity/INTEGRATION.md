# Integrating Table Capacity

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-table-capacity@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](table-capacity.css) and deferred [classic script](table-capacity.js) once after required nodes exist. Isolate document/iframe rather than duplicate IDs; no runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guests` | `HTMLInputElement` | type=range, min=1, max=40 |
| `#count` | `HTMLInputElement` | type=range, min=1, max=6 |
| `#seats` | `HTMLInputElement` | type=range, min=2, max=8 |

Native guests/tables/seats ranges distribute fictional count sequentially: each table max seats, later tables receive remaining until empty. Missing max(0,guests−tables×seats). Not balanced allocation, actual seating, event booking or safety capacity.

Host persistence and real office services outside demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
