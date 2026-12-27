# Testing Paper Estimator

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test paper-estimator/tests/contract.test.cjs
TEST_ONLY=paper-estimator node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. select `#per` with `4` → `#result` text `13 sheets · 1 bundles`.
2. fill `#copies` with `` → `#result` text `1 sheets · 1 bundles`.
3. fill `#copies` with `0` → `#summary` text `3 unused copy slots`.
4. fill `#copies` with `51` → `#result` text `13 sheets · 1 bundles`.

Native labels and explicit result; visible stack cap means count may exceed drawn sheets; use text, not picture count.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
