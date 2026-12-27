# Testing Notice Proof

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test notice-proof/tests/contract.test.cjs
TEST_ONLY=notice-proof node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. fill `#title` with `` → `#summary` text `TITLE MISSING`.
2. fill `#title` with `Sample heading` → `#summary` text `READY`.
3. fill `#text` with `   ` → `#metrics` text `0 words · 0 characters`.
4. fill `#limit` with `20` → `#summary` text `READY`.
5. fill `#text` with `Sample notice text longer than twenty` → `#summary` text `OVER LIMIT`.

Native title/body/limit labels, readable headline/metrics/summary; READY not external action.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
