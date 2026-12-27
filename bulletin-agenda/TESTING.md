# Testing Bulletin Agenda

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test bulletin-agenda/tests/contract.test.cjs
TEST_ONLY=bulletin-agenda node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. select `#format` with `cards` → `#summary` text `BULLETIN CARDS`.
2. named `Move Minutes down` → `#summary` text `BULLETIN CARDS`.
3. click `#undo` → `#summary` text `BULLETIN CARDS`.
4. click `#reset` → `#summary` text `MINUTES LIST`.

Generated movement button names identify item; focus returns to same direction unless disabled at boundary then available opposite. Text total mock counters and format distinct; neutral fixture only.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
