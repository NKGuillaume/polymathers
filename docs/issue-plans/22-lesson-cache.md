# Lesson answer-check cache: implementation design

For #22. This is a design checkpoint; performance claims require measurements from the repository environment.

## Safe cache boundary

- Keep answer keys and grading rules on the server.
- Cache only the lesson's versioned grading material, keyed by lesson ID and content/version hash.
- Reuse the existing shared server cache if one is present. Otherwise, choose a bounded cache supported across app instances; do not rely on per-process memory unless deployment topology proves it safe.
- Add a short expiration and invalidate on content version changes.
- A lesson switch changes the cache key immediately. Never use the previous lesson's key for the next submission.
- Continue to persist attempts, mastery, and results through the existing database path. Cache failure falls back to the current lookup.

## Evidence to collect

1. Establish a baseline for multiple-choice and fill-in checks, separating browser-to-server, grading lookup, and persistence time.
2. Compare warm and cold checks at the same deployment and data state.
3. Run equivalent-answer cases against both paths and compare verdict and feedback.
4. Exercise lesson switch, content update, expiration, cache miss, and cache outage.
5. Confirm no response payload contains the answer key and attempts still persist if cache is unavailable.

The issue needs code changes and latency measurements. This PR records the safe design; no app code or cache behavior changes here.