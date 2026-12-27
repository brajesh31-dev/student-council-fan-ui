# Troubleshooting Committee Board

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](committee-board.js) and load order. |
| Property edit unchanged | Dispatch actual wired native event rather than only assignment. |
| Unexpected model | Initial two tasks, one Urgent and one Routine, complete flags false. Add trimmed nonempty title with priority, duplicates allowed. Render urgent before routine even when done, stable input order within priority. Mark done/Reopen toggles task; Clear finished removes completed only. Summary counts unfinished urgent, not all tasks. No real student/work records. |
| Reload lost state | Expected ephemeral source. |
| Source art missing | Existing authorized source illustration distinct from strict package. |

Report revision, browser, viewport, exact native steps, observed/expected text using synthetic data only. [Testing](TESTING.md)
