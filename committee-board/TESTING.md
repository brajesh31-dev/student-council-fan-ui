# Testing Committee Board

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test committee-board/tests/contract.test.cjs
TEST_ONLY=committee-board node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. click `#board .card:first-child button` → `#summary` text `0 URGENT LEFT`.
2. select `#priority` with `Urgent` → `#summary` text `0 URGENT LEFT`.
3. click `#add` → `#summary` text `1 URGENT LEFT`.
4. click `#clear` → `#summary` text `1 URGENT LEFT`.

Generic Mark done/Reopen buttons repeat names, use card context; dynamic redraw may lose focus. Text priority/done separate from count.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
