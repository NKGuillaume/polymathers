# Learner level and test-out: decision plan

For #51 and joint design with #28.

## Proposed behavior for review

- Show a plain-language level per idea, never a raw score.
- Test-out is per idea, not per lesson, because mastery and review are tracked per idea.
- Require both a tell-apart question and a new-situation question to be correct without a hint.
- A successful test-out marks the idea Solid and schedules a near-term review so one lucky guess cannot skip learning permanently.
- Track recognizing an idea separately from applying it in a design or review. Do not infer one ability from the other.
- Keep the learner in control: allow “learn it anyway” and explain what test-out changes.

## Dependencies and checks

Coordinate where the entry point appears in #28's screen flow. Handle ideas without harder questions (#46) by asking the best available transfer question and describing the limit. Check existing mastery and stage logic before implementation so displayed labels match the actual engine.

This is a design proposal; no app code changes.