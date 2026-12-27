# Integrating Booth Map

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-booth-map@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](booth-map.css) and deferred [classic script](booth-map.js) once after required nodes exist. Isolate document/iframe rather than duplicate IDs; no runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#booth` | `HTMLSelectElement` |  |
| `#booths` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Six fictional square slots. Click empty places selected unique booth label if nowhere else; duplicate rejected; click occupied clears irrespective of current selection. Reset clears, prior error status may remain. No actual market booth, space allocation or route.

Host persistence and real office services outside demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
