# Awaken v1 signs in only to show Mind

In v1, Awaken's optional sign-in exists only to read Mind, the subject levels and today's study status from Polymathers. Workout progress stays device-only in localStorage, as before. There is no cloud save, upload or sync. We chose this (engineering review R7) because Awaken's save path is synchronous and local-first. Real sync needs a conflict design, upload on first sign-in and account switching, all of which would delay the Mind link. Cloud save and its approved conflict screen (R4) are deferred: see below.

## Consequences

- A player who changes devices keeps Mind (server-side) but not their workout history, until cloud save ships.
- Awaken's copy must say that workouts stay on the device and that signing in only shows Mind.

## Cloud save, later

The agreed order for Awaken is sign-in with the Mind stat, then the daily lesson quest and missed days, then cloud save. The owner approved the conflict design on 2026-12-17: each device remembers the server version it last synced. If both changed since then, Awaken shows both saves, the player picks one, and the other is kept as a backup that can be restored. Otherwise the newer save syncs silently.
