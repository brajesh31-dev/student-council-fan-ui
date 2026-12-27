# Testing Newsletter Grid

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test newsletter-grid/tests/contract.test.cjs
TEST_ONLY=newsletter-grid node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. select `#section` with `Library` → `#summary` text `2 COLUMNS`.
2. click `#move` → `#newsletter .card:first-child h3` text `Library`.
3. select `#columns` with `1` → `#summary` text `1 COLUMNS`.
4. click `#move` → `#newsletter .card:first-child h3` text `Library`.

Native columns/section/action, headers and summary text. Read ordered first card rather than geometry or ordinal as column.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
