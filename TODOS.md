# TODOS

## Awaken cloud save and sync
- **What:** Save the whole Awaken game to the player's account so it follows them across devices, including the two-device choice screen (engineering review R4, approved design: ask when both changed, keep the other as a restorable backup).
- **Why:** In v1, Awaken sign-in only shows Mind; workout progress stays on one device.
- **Pros:** Progress is never tied to one phone; the conflict design is already approved.
- **Cons:** Rewires Awaken's synchronous save path (`lib/game/useGame.tsx`), ~2–3 h careful work plus tests; first-sign-in upload and account switching on a shared device need tests.
- **Context:** Deferred by owner answer D10 (2026-12-17). Start from the design doc's R4 record and §8.1; reuse Awaken's export/import envelope (`lib/game/store.ts`) as the sync payload.
- **Depends on / blocked by:** Awaken sign-in from Polymathers v1.

## Ask OpenStax for AI-use permission
- **What:** Email OpenStax asking written permission to use their textbooks (Psychology 2e, Introduction to Philosophy, Calculus) with Polymathers' AI tutor and grader, for a free, non-commercial, ad-free learning site.
- **Why:** Current OpenStax editions are CC BY-NC-SA and their prefaces forbid ingestion into generative AI without written permission.
- **Pros:** Unlocks the best free intro texts for later subjects.
- **Cons:** They may refuse or take weeks.
- **Context:** Added 2026-12-17 (owner answer, TODO 2). Licensing finding in design §6.
- **Depends on / blocked by:** nothing; the owner sends it (Claude can draft it).
