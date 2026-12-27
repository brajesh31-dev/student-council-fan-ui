# Troubleshooting Table Capacity

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](table-capacity.js) and load order. |
| Property edit unchanged | Dispatch actual wired native event rather than only assignment. |
| Unexpected model | Native guests/tables/seats ranges distribute fictional count sequentially: each table max seats, later tables receive remaining until empty. Missing max(0,guests−tables×seats). Not balanced allocation, actual seating, event booking or safety capacity. |
| Reload lost state | Expected ephemeral source. |
| Source art missing | Existing authorized source illustration distinct from strict package. |

Report revision, browser, viewport, exact native steps, observed/expected text using synthetic data only. [Testing](TESTING.md)
