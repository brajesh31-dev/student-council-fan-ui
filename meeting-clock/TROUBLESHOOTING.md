# Troubleshooting Meeting Clock

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](meeting-clock.js) and load order. |
| Property edit unchanged | Dispatch actual wired native event rather than only assignment. |
| Unexpected model | Four native ranges, sum three invented durations against model total. Result spare if total>=sum, overrun otherwise; equality zero spare. Independent controls, no actual timer, calendar or meeting coordination. |
| Reload lost state | Expected ephemeral source. |
| Source art missing | Existing authorized source illustration distinct from strict package. |

Report revision, browser, viewport, exact native steps, observed/expected text using synthetic data only. [Testing](TESTING.md)
