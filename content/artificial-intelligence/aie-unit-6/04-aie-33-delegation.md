---
slug: aie-33-delegation
title: When an agent may act alone
objectives:
- A model passes 98 ordinary cases but fails both permission tests. Is unattended sending justified?
concepts:
- ai-delegation
exercises:
- key: desk-count
  concept: ai-delegation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A pilot passes 90 reads and fails all 5 writes. How many successful writes were observed?
  answer: 0
  tolerance: 0
  reference_answer: The rule allows zero exceptions or unauthorized actions.
  difficulty: 1
- key: desk-pair
  concept: ai-delegation
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Prepare a message”?
  typed: false
  text: 'Category: {{Read or draft}}'
  decoys:
  - External effect
  reference_answer: “Prepare a message” belongs under “Read or draft”. Grant autonomy per action.
  difficulty: 2
- key: desk-classify
  concept: ai-delegation
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Read or draft” and which under “External effect”?
  groups:
    Read or draft:
    - Look up hours
    External effect:
    - Send the message
    - Withdraw a student
  reference_answer: “Look up hours” belongs under “Read or draft”. The other examples fit “External effect”. Grant
    autonomy per action.
  difficulty: 2
- key: desk-repair
  concept: ai-delegation
  kind: check
  dimension: application
  format: fix
  prompt: When an agent may act alone. Which statement needs repair?
  lines:
  - Extend permission to all actions.
  - A draft-only pilot runs successfully. The team wants automatic submission.
  wrong: 0
  fix: Test submission separately under supervision.
  decoys:
  - Assume drafting proves safe submission.
  replies:
  - piece: Assume drafting proves safe submission.
    note: Drafting never exercised the side effect of sending a form.
  reference_answer: Drafting never exercised the side effect of sending a form.
  difficulty: 2
- key: desk-contrast
  concept: ai-delegation
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A high-impact action has no undo path. What should remain before execution?
  options:
  - text: An accountable human decision
    correct: true
  - text: Automatic approval based on read quality
    note: Read success gives no evidence about write consequences.
  reference_answer: Read success gives no evidence about write consequences.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-delegation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A home assistant can report door status reliably. What needs separate approval evidence?
  options:
  - text: Unlocking a door
    correct: true
  - text: Reading the same sensor again
    note: Unlocking changes the physical state and has a different cost of error.
  reference_answer: Unlocking changes the physical state and has a different cost of error.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-delegation
  kind: check
  dimension: application
  format: numeric
  prompt: A pilot has 98 ordinary passes and 2 failed restricted cases. What percentage of restricted cases failed?
  answer: 100
  tolerance: 0
  reference_answer: 2 ÷ 2 × 100 = 100.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-delegation
  kind: check
  dimension: application
  difficulty: 2
  prompt: A draft bot has no external effects. Adding public posting changes what most?
  reference_answer: Public posting creates an external effect.
  format: choice
  options:
  - text: Consequences of errors
    correct: true
  - text: The evidence already collected about drafting
    note: Public posting creates an external effect.
  case_of: desk-repair
- key: desk-rule
  concept: ai-delegation
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Can good results on reversible drafts alone justify irreversible decisions?
  reference_answer: The evaluation did not exercise the new consequence.
  format: blanks
  text: 'Answer: {{No}}'
  decoys:
  - 'Yes'
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-delegation -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Grant autonomy per action. Compare consequences, reversibility, evidence on difficult cases and the ability to stop quickly. A read-only lookup can qualify while an irreversible enrollment change still needs a person. Name the owner who can revoke access.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Drafting never exercised the side effect of sending a form.

## When an agent may act alone {#read}
<!-- locator: Full text -->

**A model passes 98 ordinary cases but fails both permission tests. Is unattended sending justified?** Keep sends behind review.

Grant autonomy per action. Compare consequences, reversibility, evidence on difficult cases and the ability to stop quickly. A read-only lookup can qualify while an irreversible enrollment change still needs a person. Name the owner who can revoke access.

### Worked example
1. Public lookup → Verified → Allow read
2. Draft only → Review next → No send
3. Drop class → High impact → Human decision

### Review the claim
A draft-only pilot runs successfully. The team wants automatic submission. Test submission separately under supervision. Drafting never exercised the side effect of sending a form.

### Try another setting
A home assistant can report door status reliably. What needs separate approval evidence? Unlocking a door. Unlocking changes the physical state and has a different cost of error.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
