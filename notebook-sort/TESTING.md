# Testing Notebook Sort

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test notebook-sort/tests/contract.test.cjs
TEST_ONLY=notebook-sort node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. press `#low` with `Space` → `#summary` text `2 SUPPLIES`.
2. select `#sort` with `quantity` → `#stock .card:first-child strong` text `Graph · 2`.
3. press `#low` with `Space` → `#summary` text `4 SUPPLIES`.

Native checkbox/select and explicit stock labels/count; decorative repeated bars not sole evidence.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
