---
slug: aie-29-approval
title: What the approver needs to see
objectives:
- An approval dialog says “Proceed?” without a recipient. What should be visible before confirming?
concepts:
- ai-approval
exercises:
- key: desk-measure
  concept: ai-approval
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A batch has 15 approvals. Four recipients and two other payloads changed. How many original approvals
    still match?
  answer: 9
  tolerance: 0
  reference_answer: 15 − 4 − 2 = 9.
  difficulty: 2
- key: desk-pair
  concept: ai-approval
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Before and after values”?
  typed: false
  text: 'Category: {{Decision details}}'
  decoys:
  - Distractions
  reference_answer: “Before and after values” belongs under “Decision details”. Show who is affected, what changes,
    sensitive fields and whether the action can be undone.
  difficulty: 2
- key: desk-classify
  concept: ai-approval
  kind: check
  dimension: application
  format: order
  prompt: A recipient changes just after approval. Put the safe sequence in order.
  reference_answer: Approve the original proposal → Detect the changed recipient → Invalidate the old approval →
    Request review of the new proposal.
  difficulty: 2
  items:
  - Approve the original proposal
  - Detect the changed recipient
  - Invalidate the old approval
  - Request review of the new proposal
- key: desk-repair
  concept: ai-approval
  kind: check
  dimension: application
  format: fix
  prompt: What the approver needs to see. Which statement needs repair?
  lines:
  - A reviewer approves sending a transcript to one office. The destination then changes.
  - Reuse the earlier approval.
  wrong: 1
  fix: Show the change and request new approval.
  decoys:
  - Hide the destination to reduce clutter.
  replies:
  - piece: Hide the destination to reduce clutter.
    note: The earlier decision covered a different recipient.
  reference_answer: The earlier decision covered a different recipient.
  difficulty: 2
- key: desk-contrast
  concept: ai-approval
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A reviewer can approve but cannot decline. What essential control is missing?
  options:
  - text: A way to refuse
    correct: true
  - text: A brighter confirmation button
    note: Meaningful oversight requires a real alternative.
  reference_answer: Meaningful oversight requires a real alternative.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-approval
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A payment amount doubles after confirmation. What should the system request?
  options:
  - text: A new decision on the revised amount
    correct: true
  - text: An automatic send using the old consent
    note: The person approved a specific amount.
  reference_answer: The person approved a specific amount.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-approval
  kind: check
  dimension: recall
  format: numeric
  prompt: Of 12 drafts, 5 change after review. How many remain identical to the approved proposals?
  answer: 7
  tolerance: 0
  reference_answer: 12 − 5 = 7.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-approval
  kind: check
  dimension: application
  difficulty: 2
  prompt: An approval expires at noon. A request arrives at 12:01. What is needed?
  reference_answer: The allowed time has passed.
  format: choice
  options:
  - text: Fresh approval
    correct: true
  - text: Reuse the expired approval
    note: The allowed time has passed.
  case_of: desk-repair
- key: desk-rule
  concept: ai-approval
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Which record lets a service check whether the recipient changed after approval?
  reference_answer: Compare the approved proposal with the current one.
  format: blanks
  text: 'Answer: {{The approved destination}}'
  decoys:
  - The model version alone
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-approval -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Show who is affected, what changes, sensitive fields and whether the action can be undone. Bind approval to that specific proposal. If the recipient or payload changes, require fresh review. Refusal must be easy to choose.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
The earlier decision covered a different recipient.

## What the approver needs to see {#read}
<!-- locator: Full text -->

**An approval dialog says “Proceed?” without a recipient. What should be visible before confirming?** Recipient and exact change.

Show who is affected, what changes, sensitive fields and whether the action can be undone. Bind approval to that specific proposal. If the recipient or payload changes, require fresh review. Refusal must be easy to choose.

### Worked example
1. Draft → Recipient A → Review
2. Approved → Same details → Eligible
3. Edited → Recipient B → Review again

### Review the claim
A reviewer approves sending a transcript to one office. The destination then changes. Show the change and request new approval. The earlier decision covered a different recipient.

### Try another setting
A payment amount doubles after confirmation. What should the system request? A new decision on the revised amount. The person approved a specific amount.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
