# Testing Event Slots

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test event-slots/tests/contract.test.cjs
TEST_ONLY=event-slots node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. click `#reserve` → `#summary` text `1 EVENTS`.
2. click `#reserve` → `#status` text `Room already reserved`.
3. select `#room` with `Library` → `#summary` text `1 EVENTS`.
4. click `#reserve` → `#summary` text `2 EVENTS`.
5. click `#events .card:first-child button` → `#summary` text `1 EVENTS`.

Native labels, generated Remove names may repeat; use row context. Text count local only.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
