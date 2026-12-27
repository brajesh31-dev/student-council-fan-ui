# Integrating Newsletter Grid

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-newsletter-grid@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](newsletter-grid.css) and deferred [classic script](newsletter-grid.js) once after required nodes exist. Isolate document/iframe rather than duplicate IDs; no runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#columns` | `HTMLSelectElement` |  |
| `#section` | `HTMLSelectElement` |  |
| `#move` | `HTMLButtonElement` |  |

Three fixed section titles, column choice changes CSS grid width, not contents. Move selected to front, unique array preserved; no-op already first. Cards COL ordinal means sequence position, not CSS column index. There is no reset except reload, no actual newsletter publication or message.

Host persistence and real office services outside demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
