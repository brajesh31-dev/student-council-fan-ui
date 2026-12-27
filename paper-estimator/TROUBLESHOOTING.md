# Troubleshooting Paper Estimator

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](paper-estimator.js) and load order. |
| Property edit unchanged | Dispatch actual wired native event rather than only assignment. |
| Unexpected model | Copies and bundle fields derive floor and clamp1..max (1000/200), blank or zero coerces minimum1, raw editable values not rewritten. Copies per sheet1/2/4; sheets ceil copies/per, bundles ceil sheets/bundle. Stack renders at most12 sheets, summary unused copy slots. Fictional arithmetic, no actual procurement or print production. |
| Reload lost state | Expected ephemeral source. |
| Source art missing | Existing authorized source illustration distinct from strict package. |

Report revision, browser, viewport, exact native steps, observed/expected text using synthetic data only. [Testing](TESTING.md)
