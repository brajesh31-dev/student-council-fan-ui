# Use Point Ledger

Open [source demo](index.html) from fresh local state, using benign invented inputs.

1. click `#spend` → `#balance` text `85 points left`.
2. fill `#amount` with `100` → `#balance` text `85 points left`.
3. click `#spend` → `#status` text `Invalid item or insufficient points`.
4. click `#undo` → `#balance` text `100 points left`.

Fixed 100 invented points. Record requires trimmed nonempty item and integer amount1..remaining; duplicates separate, over-budget rejected. Accepted status Recorded fictionally; Undo pops last accepted and redraws, status may remain. No real finance, purchase or currency.

No real records, finances, voting, scheduling, bookings, messages or external actions. [Testing](TESTING.md)
