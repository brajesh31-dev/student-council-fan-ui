# Use Newsletter Grid

Open [source demo](index.html) from fresh local state, using benign invented inputs.

1. select `#section` with `Library` → `#summary` text `2 COLUMNS`.
2. click `#move` → `#newsletter .card:first-child h3` text `Library`.
3. select `#columns` with `1` → `#summary` text `1 COLUMNS`.
4. click `#move` → `#newsletter .card:first-child h3` text `Library`.

Three fixed section titles, column choice changes CSS grid width, not contents. Move selected to front, unique array preserved; no-op already first. Cards COL ordinal means sequence position, not CSS column index. There is no reset except reload, no actual newsletter publication or message.

No real records, finances, voting, scheduling, bookings, messages or external actions. [Testing](TESTING.md)
