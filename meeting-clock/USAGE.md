# Use Meeting Clock

Open [source demo](index.html) from fresh local state, using benign invented inputs.

1. fill `#total` with `40` → `#result` text `0 min spare`.
2. fill `#a` with `15` → `#result` text `5 min overrun`.
3. fill `#total` with `50` → `#result` text `5 min spare`.

Four native ranges, sum three invented durations against model total. Result spare if total>=sum, overrun otherwise; equality zero spare. Independent controls, no actual timer, calendar or meeting coordination.

No real records, finances, voting, scheduling, bookings, messages or external actions. [Testing](TESTING.md)
