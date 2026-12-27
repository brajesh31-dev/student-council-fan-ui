# Testing Volunteer Rotation

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test volunteer-rotation/tests/contract.test.cjs
TEST_ONLY=volunteer-rotation node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. click `#next` → `#summary` text `ROTATION 2`.
2. select `#day` with `2` → `#summary` text `ROTATION 2`.
3. click `#next` → `#summary` text `ROTATION 3`.
4. click `#reset` → `#summary` text `ROTATION 1`.

Native day select and Rotate/Reset; text rotation, fixture uses only underlying day value and count, no named outputs.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
