# Integrating Event Slots

Verified GitHub strict v0.1.0 exact original JS/CSS with license/metadata only. Excludes HTML, art, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub version and named prerelease separately verified; public npm deferred.

Only after verified actual publication, visibility and authentication:

```sh
npm install @brajesh31-dev/council-event-slots@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native selector contract. Load [CSS](event-slots.css) and deferred [classic script](event-slots.js) once after required nodes exist. Isolate document/iframe rather than duplicate IDs; no runtime import/custom event API.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=45 |
| `#room` | `HTMLSelectElement` |  |
| `#time` | `HTMLSelectElement` |  |
| `#reserve` | `HTMLButtonElement` |  |
| `#events` | `HTMLDivElement` |  |

Trim nonempty event title, room/time native options. Reject duplicate room+time, distinct room same time allowed; no duration overlap check. Entries sorted by time, equal time retains insertion order; Remove exact object, duplicate title allowed. Status may persist after remove. No actual events, booking, messages or calendars.

Host persistence and real office services outside demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
