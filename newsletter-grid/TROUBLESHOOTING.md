# Troubleshooting Newsletter Grid

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](newsletter-grid.js) and load order. |
| Property edit unchanged | Dispatch actual wired native event rather than only assignment. |
| Unexpected model | Three fixed section titles, column choice changes CSS grid width, not contents. Move selected to front, unique array preserved; no-op already first. Cards COL ordinal means sequence position, not CSS column index. There is no reset except reload, no actual newsletter publication or message. |
| Reload lost state | Expected ephemeral source. |
| Source art missing | Existing authorized source illustration distinct from strict package. |

Report revision, browser, viewport, exact native steps, observed/expected text using synthetic data only. [Testing](TESTING.md)
