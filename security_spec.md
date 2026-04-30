# Security Specification - Abdul Baasit's Birthday Guestbook

## Data Invariants
- **Immutability**: Once a guestbook entry is created, it cannot be modified or deleted by anyone.
- **Server Integrity**: The `createdAt` field must exactly match the server's time (`request.time`).
- **Schema Strictness**: Entries must have exactly five fields: `name`, `relationship`, `message`, `vibe`, and `createdAt`.

## The "Dirty Dozen" Payloads (Test Cases)

1. **Missing Name**: `{ relationship: "Friend", message: "HBD!", vibe: "🎂", createdAt: server_timestamp() }` -> DENIED
2. **Missing Message**: `{ name: "Alice", relationship: "Friend", vibe: "🎂", createdAt: server_timestamp() }` -> DENIED
3. **Extra Field (Identity Spoofing attempt)**: `{ name: "Alice", relationship: "Friend", message: "HBD!", vibe: "🎂", createdAt: server_timestamp(), isAdmin: true }` -> DENIED
4. **Incorrect Timestamp (Future)**: `{ name: "Alice", ..., createdAt: "2027-01-01T00:00:00Z" }` -> DENIED
5. **Overlong Name (1KB)**: `{ name: "A".repeat(1024), ... }` -> DENIED
6. **Overlong Message (10KB)**: `{ message: "A".repeat(10000), ... }` -> DENIED
7. **Attempt Update**: `db.collection('guestbook').doc('123').update({ message: "hacked" })` -> DENIED
8. **Attempt Delete**: `db.collection('guestbook').doc('123').delete()` -> DENIED
9. **Null Fields**: `{ name: null, ... }` -> DENIED
10. **Wrong Types (Array name)**: `{ name: ["Alice"], ... }` -> DENIED
11. **Malicious ID injection**: `db.collection('guestbook').doc('.../poison').set(...)` -> DENIED (Handled by entryId path)
12. **Unauthorized Read (Blanket)**: While reads are public, we ensure no one can read the root of the database besides specific collections.

## Test Runner
The following logic will be implemented in `src/lib/firebase/test-rules.ts` (conceptual).
