# Use Booth Map

Open [source demo](index.html) from fresh local state, using benign invented inputs.

1. named `Square 1: Empty` → `#summary` text `1/6 SPACES`.
2. named `Square 2: Empty` → `#status` text `Booth already placed`.
3. select `#booth` with `Art` → `#summary` text `1/6 SPACES`.
4. named `Square 2: Empty` → `#summary` text `2/6 SPACES`.
5. named `Square 1: Books` → `#summary` text `1/6 SPACES`.
6. click `#reset` → `#summary` text `0/6 SPACES`.

Six fictional square slots. Click empty places selected unique booth label if nowhere else; duplicate rejected; click occupied clears irrespective of current selection. Reset clears, prior error status may remain. No actual market booth, space allocation or route.

No real records, finances, voting, scheduling, bookings, messages or external actions. [Testing](TESTING.md)
