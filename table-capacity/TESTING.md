# Testing Table Capacity

Existing [browser harness](../tools/test-components.cjs) covers this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with existing browser setup:

```sh
node --test table-capacity/tests/contract.test.cjs
TEST_ONLY=table-capacity node tools/test-components.cjs
```

New static test verifies exact runtime/art digests, native IDs/types and fixture structure without browser.

1. fill `#count` with `4` → `#missing` text `0 unassigned`.
2. fill `#seats` with `2` → `#missing` text `9 unassigned`.
3. fill `#guests` with `8` → `#missing` text `0 unassigned`.

Labelled ranges and numeric table occupancy/unassigned text; glyph counts decorative.

New fixture expectations source-derived; hosted/browser verification pending. No download/audio/real-world action in these fixture steps. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
