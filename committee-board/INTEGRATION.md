# Integrating Committee Board

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-committee-board@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](committee-board.css) and deferred [classic script](committee-board.js) once after required nodes exist. Isolate document/iframe rather than duplicate IDs; no runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#task` | `HTMLInputElement` | maxlength=55 |
| `#priority` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#clear` | `HTMLButtonElement` |  |
| `#board` | `HTMLDivElement` |  |

Initial two tasks, one Urgent and one Routine, complete flags false. Add trimmed nonempty title with priority, duplicates allowed. Render urgent before routine even when done, stable input order within priority. Mark done/Reopen toggles task; Clear finished removes completed only. Summary counts unfinished urgent, not all tasks. No real student/work records.

Host persistence and real office services outside demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
