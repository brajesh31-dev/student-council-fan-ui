# Integrating Meeting Clock

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-meeting-clock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](meeting-clock.css) and deferred [classic script](meeting-clock.js) once after required nodes exist. Isolate document/iframe rather than duplicate IDs; no runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#total` | `HTMLInputElement` | type=range, min=20, max=90 |
| `#a` | `HTMLInputElement` | type=range, min=5, max=30 |
| `#b` | `HTMLInputElement` | type=range, min=5, max=45 |
| `#c` | `HTMLInputElement` | type=range, min=5, max=30 |

Four native ranges, sum three invented durations against model total. Result spare if total>=sum, overrun otherwise; equality zero spare. Independent controls, no actual timer, calendar or meeting coordination.

Host persistence and real office services outside demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
