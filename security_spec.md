# Security Specification — Safety Bingo Studio

## 1. Data Invariants
1. Unauthenticated viewers may only read the live game document (`games/live`) and public safety item overrides (`safetyOverrides/{itemId}`). They can never create, update, or delete any document.
2. Only authenticated Google users with a verified email (`request.auth != null && request.auth.token.email_verified == true`) can create, update, or delete game state or safety item overrides.
3. No PII (email addresses, phone numbers, user profiles) is stored in `games` or `safetyOverrides`.
4. `drawnNumbers` is strictly bounded to at most 75 integers (`1..75`).
5. `hostUid` / `updatedBy` must always match `request.auth.uid` on write, and `updatedAt` must always equal `request.time`.
6. Document IDs must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.

## 2. Adversarial Payloads Tested
1. Unauthenticated write to `games/live` -> `PERMISSION_DENIED`
2. Authenticated write with `email_verified == false` -> `PERMISSION_DENIED`
3. Spoofed `hostUid != request.auth.uid` -> `PERMISSION_DENIED`
4. Shadow/ghost field injection (`isAdmin: true`) -> `PERMISSION_DENIED`
5. Oversized `eventTitle` (> 100 chars) -> `PERMISSION_DENIED`
6. Oversized `drawnNumbers` array (> 75 items) -> `PERMISSION_DENIED`
7. Invalid `winPattern` enum value -> `PERMISSION_DENIED`
8. Invalid `letterFilter` enum value -> `PERMISSION_DENIED`
9. Client-supplied fake `updatedAt` timestamp (`!= request.time`) -> `PERMISSION_DENIED`
10. Invalid `cardCount` (< 1 or > 200) -> `PERMISSION_DENIED`
11. Unauthenticated delete on `safetyOverrides/1` -> `PERMISSION_DENIED`
12. Collection `list` scraping on `games` -> `PERMISSION_DENIED`
