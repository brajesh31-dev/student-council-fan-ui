# Use Paper Estimator

Open [source demo](index.html) from fresh local state, using benign invented inputs.

1. select `#per` with `4` → `#result` text `13 sheets · 1 bundles`.
2. fill `#copies` with `` → `#result` text `1 sheets · 1 bundles`.
3. fill `#copies` with `0` → `#summary` text `3 unused copy slots`.
4. fill `#copies` with `51` → `#result` text `13 sheets · 1 bundles`.

Copies and bundle fields derive floor and clamp1..max (1000/200), blank or zero coerces minimum1, raw editable values not rewritten. Copies per sheet1/2/4; sheets ceil copies/per, bundles ceil sheets/bundle. Stack renders at most12 sheets, summary unused copy slots. Fictional arithmetic, no actual procurement or print production.

No real records, finances, voting, scheduling, bookings, messages or external actions. [Testing](TESTING.md)
