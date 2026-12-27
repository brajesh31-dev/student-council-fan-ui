# Troubleshooting Event Slots

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](event-slots.js) and load order. |
| Property edit unchanged | Dispatch actual wired native event rather than only assignment. |
| Unexpected model | Trim nonempty event title, room/time native options. Reject duplicate room+time, distinct room same time allowed; no duration overlap check. Entries sorted by time, equal time retains insertion order; Remove exact object, duplicate title allowed. Status may persist after remove. No actual events, booking, messages or calendars. |
| Reload lost state | Expected ephemeral source. |
| Source art missing | Existing authorized source illustration distinct from strict package. |

Report revision, browser, viewport, exact native steps, observed/expected text using synthetic data only. [Testing](TESTING.md)
