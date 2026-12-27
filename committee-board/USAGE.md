# Use Committee Board

Open [source demo](index.html) from fresh local state, using benign invented inputs.

1. click `#board .card:first-child button` → `#summary` text `0 URGENT LEFT`.
2. select `#priority` with `Urgent` → `#summary` text `0 URGENT LEFT`.
3. click `#add` → `#summary` text `1 URGENT LEFT`.
4. click `#clear` → `#summary` text `1 URGENT LEFT`.

Initial two tasks, one Urgent and one Routine, complete flags false. Add trimmed nonempty title with priority, duplicates allowed. Render urgent before routine even when done, stable input order within priority. Mark done/Reopen toggles task; Clear finished removes completed only. Summary counts unfinished urgent, not all tasks. No real student/work records.

No real records, finances, voting, scheduling, bookings, messages or external actions. [Testing](TESTING.md)
