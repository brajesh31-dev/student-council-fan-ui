# Testing Meeting Clock

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test meeting-clock/tests/contract.test.cjs
TEST_ONLY=meeting-clock node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. fill `#total` with `40` → `#result` text `0 min spare`.
2. fill `#a` with `15` → `#result` text `5 min overrun`.
3. fill `#total` with `50` → `#result` text `5 min spare`.

Labelled ranges and rows with minutes; text spare/overrun independent, no live elapsed time.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
