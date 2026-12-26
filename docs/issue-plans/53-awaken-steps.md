# Awaken integration: boundary and sequence

For #53. Most implementation belongs in the separate Awaken project, which is not available in this repository session. This note defines the Polymathers side and the questions to confirm when that code is available.

## Polymathers responsibilities

1. Sign-in remains owned by the relevant app; do not copy credentials or session secrets between apps.
2. The You page may expose the Mind summary and a subject wheel based on the derived values in `lib/mind.ts`.
3. Keep Mind derived from learning progress per ADR 0003.
4. Expose only the approved Mind status surface to Awaken per ADR 0004.
5. Cloud-save conflict resolution belongs in Awaken; its agreed behavior should retain the unselected version as a backup.

## Gate before implementation

Confirm current Awaken behavior and schema access with the owner. Then specify a versioned, minimal contract, authentication boundary, failure state, and tests. Do not create or alter live Supabase schemas from this plan.

No application or database changes are included.