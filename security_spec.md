# Security Specification — Between Us

## 1. Data Invariants
1. Every `Letter`, `DiaryEntry`, and `MemoryPin` lives strictly under `/users/{userId}/...` and belongs solely to `userId`.
2. `ownerId` must equal both `{userId}` path segment and `request.auth.uid`.
3. Only verified authenticated users (`request.auth != null && request.auth.token.email_verified == true`) can read or write their own documents.
4. `createdAt` is immutable after creation and must equal `request.time` on creation; `updatedAt` must equal `request.time` on both creation and updates.
5. An unlocked letter (`status == 'unlocked'`) cannot be reverted to `'draft'` or `'scheduled'`.
6. All document IDs must match `^[a-zA-Z0-9_\-]+$` with length 1–128, and all string fields have strict maximum length bounds.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Unauthenticated read/write to `/users/uid1/letters/l1` -> `PERMISSION_DENIED`
2. Unverified email (`email_verified: false`) attempting write -> `PERMISSION_DENIED`
3. Cross-user read (`uid2` reading `uid1` diary entry) -> `PERMISSION_DENIED`
4. Cross-user list query without matching owner -> `PERMISSION_DENIED`
5. Identity spoofing (`ownerId: "victimUid"` under `attackerUid` path) -> `PERMISSION_DENIED`
6. Shadow/ghost field injection (`isAdmin: true` or `extra: "x"`) -> `PERMISSION_DENIED`
7. Oversized ID poisoning (200-char document ID or invalid characters like `../`) -> `PERMISSION_DENIED`
8. Oversized string DoS (>12KB diary body or >160 char title) -> `PERMISSION_DENIED`
9. Client-forged `createdAt` / `updatedAt` timestamp (not `request.time`) -> `PERMISSION_DENIED`
10. Mutating immutable `createdAt` or `ownerId` during `update` -> `PERMISSION_DENIED`
11. Invalid enum value (`mood: "Angry"` or `category: "unknown"`) -> `PERMISSION_DENIED`
12. Reverting an already unlocked letter back to `draft` -> `PERMISSION_DENIED`
