# Use Table Capacity

Open [source demo](index.html) from fresh local state, using benign invented inputs.

1. fill `#count` with `4` → `#missing` text `0 unassigned`.
2. fill `#seats` with `2` → `#missing` text `9 unassigned`.
3. fill `#guests` with `8` → `#missing` text `0 unassigned`.

Native guests/tables/seats ranges distribute fictional count sequentially: each table max seats, later tables receive remaining until empty. Missing max(0,guests−tables×seats). Not balanced allocation, actual seating, event booking or safety capacity.

No real records, finances, voting, scheduling, bookings, messages or external actions. [Testing](TESTING.md)
