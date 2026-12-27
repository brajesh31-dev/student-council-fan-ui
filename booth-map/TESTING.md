# Testing Booth Map

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test booth-map/tests/contract.test.cjs
TEST_ONLY=booth-map node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. named `Square 1: Empty` → `#summary` text `1/6 SPACES`.
2. named `Square 2: Empty` → `#status` text `Booth already placed`.
3. select `#booth` with `Art` → `#summary` text `1/6 SPACES`.
4. named `Square 2: Empty` → `#summary` text `2/6 SPACES`.
5. named `Square 1: Books` → `#summary` text `1/6 SPACES`.
6. click `#reset` → `#summary` text `0/6 SPACES`.

Generated Squares include ordinal/current label and aria-pressed, redraw can lose focus; visible count independent.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
