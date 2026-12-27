# Use Event Slots

Open [source demo](index.html) from fresh local state, using benign invented inputs.

1. click `#reserve` → `#summary` text `1 EVENTS`.
2. click `#reserve` → `#status` text `Room already reserved`.
3. select `#room` with `Library` → `#summary` text `1 EVENTS`.
4. click `#reserve` → `#summary` text `2 EVENTS`.
5. click `#events .card:first-child button` → `#summary` text `1 EVENTS`.

Trim nonempty event title, room/time native options. Reject duplicate room+time, distinct room same time allowed; no duration overlap check. Entries sorted by time, equal time retains insertion order; Remove exact object, duplicate title allowed. Status may persist after remove. No actual events, booking, messages or calendars.

No real records, finances, voting, scheduling, bookings, messages or external actions. [Testing](TESTING.md)
