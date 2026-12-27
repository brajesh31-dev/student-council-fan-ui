# Testing Point Ledger

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test point-ledger/tests/contract.test.cjs
TEST_ONLY=point-ledger node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. click `#spend` → `#balance` text `85 points left`.
2. fill `#amount` with `100` → `#balance` text `85 points left`.
3. click `#spend` → `#status` text `Invalid item or insufficient points`.
4. click `#undo` → `#balance` text `100 points left`.

Native labels and explicit buttons; Undo disabled empty; compare balance independent previous status.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
