# Testing Rubber Stamp

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test rubber-stamp/tests/contract.test.cjs
TEST_ONLY=rubber-stamp node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. fill `#label` with `SAMPLE` → `#stamp` text `SAMPLE`.
2. select `#ink` with `#173c62` → `#stamp` text `SAMPLE`.
3. fill `#rotate` with `15` → `#stamp` text `SAMPLE`.
4. click `#reset` → `#stamp` text `FILED`.

Native labels and literal text, ink and angle controls accessible rather than reading decoration.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
