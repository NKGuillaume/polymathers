---
slug: aie-28-agent-permissions
title: Permissions in code
objectives:
- Front Desk can read deadlines. A model proposes editing one. Where should the final decision happen?
concepts:
- agent-permissions
exercises:
- key: desk-count
  concept: agent-permissions
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A role may view 3 records and edit none. How many edits may it perform?
  answer: 0
  tolerance: 0
  reference_answer: The rule allows zero exceptions or unauthorized actions.
  difficulty: 1
- key: desk-pair
  concept: agent-permissions
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Authenticated session”?
  typed: false
  text: 'Category: {{Identity}}'
  decoys:
  - Authority
  reference_answer: “Authenticated session” belongs under “Identity”. Least privilege gives a task only the authority
    it needs.
  difficulty: 2
- key: desk-classify
  concept: agent-permissions
  kind: check
  dimension: application
  format: sort
  prompt: Which examples belong under “Identity” and which under “Authority”?
  groups:
    Identity:
    - Verified account
    Authority:
    - Allowed record set
    - Granted operation
  reference_answer: “Verified account” belongs under “Identity”. The other examples fit “Authority”. Least privilege
    gives a task only the authority it needs.
  difficulty: 2
- key: desk-repair
  concept: agent-permissions
  kind: check
  dimension: application
  format: fix
  prompt: Permissions in code. Which statement needs repair?
  lines:
  - Check only that someone signed in.
  - A student can read their own file. The tool receives a different student’s file ID.
  wrong: 0
  fix: Check access to that specific file.
  decoys:
  - Trust any ID supplied by the model.
  replies:
  - piece: Trust any ID supplied by the model.
    note: Identity answers who. Authorization answers which record and which action.
  reference_answer: Identity answers who. Authorization answers which record and which action.
  difficulty: 2
- key: desk-contrast
  concept: agent-permissions
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Permission was revoked after sign-in. What must the service check on the next write?
  options:
  - text: Current authorization
    correct: true
  - text: Yesterday’s login success
    note: A valid identity can lose authority.
  reference_answer: A valid identity can lose authority.
  difficulty: 3
- key: desk-transfer-case
  concept: agent-permissions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: An editor can revise drafts but cannot publish. Which control enforces the distinction?
  options:
  - text: A server check on publication
    correct: true
  - text: A reminder in the writing prompt
    note: The publishing service makes the final decision.
  reference_answer: The publishing service makes the final decision.
  difficulty: 4
- key: retry-desk-classify
  concept: agent-permissions
  kind: check
  dimension: application
  format: numeric
  prompt: A worker has read-only access to 4 of 10 folders. It requests one read per folder. How many reads must
    be denied?
  answer: 6
  tolerance: 0
  reference_answer: 10 − 4 = 6.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: agent-permissions
  kind: check
  dimension: application
  difficulty: 2
  prompt: Two people share a role but own different files. Is a role check alone enough for owner-only access?
  reference_answer: The requirement names both the role and the resource owner.
  format: choice
  options:
  - text: No, compare the owner too
    correct: true
  - text: Yes, the role is sufficient
    note: The requirement names both the role and the resource owner.
  case_of: desk-repair
- key: desk-rule
  concept: agent-permissions
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: What should happen if the required permission cannot be established?
  reference_answer: Missing authority is a reason to stop.
  format: blanks
  text: 'Answer: {{Deny the operation}}'
  decoys:
  - Grant temporary access by default
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: agent-permissions -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

Least privilege gives a task only the authority it needs. At the service boundary verify the authenticated actor, action and resource on every request. Deny missing grants even when the assistant says the user agreed.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
Identity answers who. Authorization answers which record and which action.

## Permissions in code {#read}
<!-- locator: Full text -->

**Front Desk can read deadlines. A model proposes editing one. Where should the final decision happen?** In the service handling the write.

Least privilege gives a task only the authority it needs. At the service boundary verify the authenticated actor, action and resource on every request. Deny missing grants even when the assistant says the user agreed.

### Worked example
1. Own draft → Read granted → Allow
2. Other draft → No grant → Deny
3. Own draft → Delete absent → Deny

### Review the claim
A student can read their own file. The tool receives a different student’s file ID. Check access to that specific file. Identity answers who. Authorization answers which record and which action.

### Try another setting
An editor can revise drafts but cannot publish. Which control enforces the distinction? A server check on publication. The publishing service makes the final decision.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
