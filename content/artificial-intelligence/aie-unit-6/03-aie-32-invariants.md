---
slug: aie-32-invariants
title: Rules that must always hold
objectives:
- A system must never send without approval. Is a 99% approval rate enough?
concepts:
- ai-invariants
exercises:
- key: desk-count
  concept: ai-invariants
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A log contains 99 authorized changes and one unauthorized change. How many exceptions are allowed under
    an always-authorized rule?
  answer: 0
  tolerance: 0
  reference_answer: The rule allows zero exceptions or unauthorized actions.
  difficulty: 1
- key: desk-pair
  concept: ai-invariants
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “No duplicate charges”?
  typed: false
  text: 'Category: {{Universal rule}}'
  decoys:
  - Aggregate target
  reference_answer: “No duplicate charges” belongs under “Universal rule”. An invariant is a rule that must hold
    for every allowed state or transition.
  difficulty: 2
- key: desk-classify
  concept: ai-invariants
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Universal rule” and which under “Aggregate target”?
  groups:
    Universal rule:
    - Every send authorized
    Aggregate target:
    - Average delay below 2 s
    - 95% positive ratings
  reference_answer: “Every send authorized” belongs under “Universal rule”. The other examples fit “Aggregate target”.
    An invariant is a rule that must hold for every allowed state or transition.
  difficulty: 2
- key: desk-repair
  concept: ai-invariants
  kind: check
  dimension: application
  format: fix
  prompt: Rules that must always hold. Which statement needs repair?
  lines:
  - Allow duplicates on busy days.
  - A second click issues the same certificate twice. The rule permits one per request.
  wrong: 0
  fix: Enforce uniqueness by request ID.
  decoys:
  - Count only the first issue in reports.
  replies:
  - piece: Count only the first issue in reports.
    note: Hiding the second effect leaves the violation in place.
  reference_answer: Hiding the second effect leaves the violation in place.
  difficulty: 2
- key: desk-contrast
  concept: ai-invariants
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: One duplicate appears among a million requests. What follows for a strict uniqueness guarantee?
  options:
  - text: It has a counterexample
    correct: true
  - text: It holds universally
    note: Frequency does not change the universal claim.
  reference_answer: Frequency does not change the universal claim.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-invariants
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A room must never exceed 20 occupants. Which observation disproves compliance?
  options:
  - text: A single count of 21
    correct: true
  - text: A weekly average of 12
    note: The maximum applies at every instant.
  reference_answer: The maximum applies at every instant.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-invariants
  kind: check
  dimension: application
  format: numeric
  prompt: Of 500 distinct sends, 497 had valid approval. How many counterexamples exist to the approval rule?
  answer: 3
  tolerance: 0
  reference_answer: 500 − 497 = 3.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-invariants
  kind: check
  dimension: application
  difficulty: 2
  prompt: A service admits exactly 20 people with a ceiling of 20. How many exceed capacity?
  reference_answer: Equality is permitted.
  format: numeric
  answer: 0
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: ai-invariants
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: A rule says no unapproved exports. How many contrary examples disprove it?
  reference_answer: One observed violation is enough.
  format: numeric
  answer: 1
  tolerance: 0
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-invariants -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

An invariant is a rule that must hold for every allowed state or transition. Enforce it at the point of change. Test the normal path, refusal, expiry and replay. A counterexample disproves a universal claim even when the overall rate looks excellent.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Hiding the second effect leaves the violation in place.

## Rules that must always hold {#read}
<!-- locator: Full text -->

**A system must never send without approval. Is a 99% approval rate enough?** One violation breaks the rule.

An invariant is a rule that must hold for every allowed state or transition. Enforce it at the point of change. Test the normal path, refusal, expiry and replay. A counterexample disproves a universal claim even when the overall rate looks excellent.

### Worked example
1. Valid approval → Matching send → Allowed
2. No approval → Blocked → Rule holds
3. Expired → Sent → Violation

### Review the claim
A second click issues the same certificate twice. The rule permits one per request. Enforce uniqueness by request ID. Hiding the second effect leaves the violation in place.

### Try another setting
A room must never exceed 20 occupants. Which observation disproves compliance? A single count of 21. The maximum applies at every instant.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
