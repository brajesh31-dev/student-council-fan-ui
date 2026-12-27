# Use Notice Proof

Open [source demo](index.html) from fresh local state, using benign invented inputs.

1. fill `#title` with `` → `#summary` text `TITLE MISSING`.
2. fill `#title` with `Sample heading` → `#summary` text `READY`.
3. fill `#text` with `   ` → `#metrics` text `0 words · 0 characters`.
4. fill `#limit` with `20` → `#summary` text `READY`.
5. fill `#text` with `Sample notice text longer than twenty` → `#summary` text `OVER LIMIT`.

Title trimmed or Untitled; body mirrored raw literal text. Metrics uses raw length only when body trimmed nonempty, otherwise zero words and zero chars even if spaces. Summary title missing first, otherwise raw body.length>limit over, else READY; empty body can be READY. No publishing/communications or student records.

No real records, finances, voting, scheduling, bookings, messages or external actions. [Testing](TESTING.md)
