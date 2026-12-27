# Integrating Point Ledger

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-point-ledger@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](point-ledger.css) and deferred [classic script](point-ledger.js) once after required nodes exist. Isolate document/iframe rather than duplicate IDs; no runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLInputElement` | maxlength=40 |
| `#amount` | `HTMLInputElement` | type=number, min=1, max=100 |
| `#spend` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Fixed 100 invented points. Record requires trimmed nonempty item and integer amount1..remaining; duplicates separate, over-budget rejected. Accepted status Recorded fictionally; Undo pops last accepted and redraws, status may remain. No real finance, purchase or currency.

Host persistence and real office services outside demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
