---
slug: models-that-act
title: Tools
objectives:
- A model writes “sent” in a chat. Where would you look for evidence that a message was accepted?
concepts:
- tool-using-agents
exercises:
- key: desk-count
  concept: tool-using-agents
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A tool reports 16 accepted tasks but only 11 completed. How many are unconfirmed as complete?
  answer: 5
  tolerance: 0
  reference_answer: 16 − 11 = 5.
  difficulty: 1
- key: desk-pair
  concept: tool-using-agents
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Fetch status”?
  typed: false
  text: 'Category: {{Read only}}'
  decoys:
  - Changes state
  reference_answer: “Fetch status” belongs under “Read only”. A tool is a function the application can run.
  difficulty: 2
- key: desk-classify
  concept: tool-using-agents
  kind: check
  dimension: application
  format: order
  prompt: Put the successful path for a tool request in order.
  reference_answer: Propose an action and arguments → Validate the proposal and permissions → Execute the authorized
    request → Report the returned status.
  difficulty: 2
  items:
  - Propose an action and arguments
  - Validate the proposal and permissions
  - Execute the authorized request
  - Report the returned status
- key: desk-repair
  concept: tool-using-agents
  kind: check
  dimension: application
  format: fix
  prompt: Tools. Which statement needs repair?
  lines:
  - Tell the student it arrived.
  - The service returned a queue identifier but no delivery confirmation.
  wrong: 0
  fix: Report that it was queued.
  decoys:
  - Call it delivered because the ID exists.
  replies:
  - piece: Call it delivered because the ID exists.
    note: An accepted job can still fail after queuing.
  reference_answer: An accepted job can still fail after queuing.
  difficulty: 2
- key: desk-contrast
  concept: tool-using-agents
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A booking service rejects an invalid date. What should the assistant report?
  options:
  - text: The request needs correction
    correct: true
  - text: A reservation exists
    note: A rejected call makes no reservation.
  reference_answer: A rejected call makes no reservation.
  difficulty: 3
- key: desk-transfer-case
  concept: tool-using-agents
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A shopping bot says the order shipped. What supports that specific claim?
  options:
  - text: Carrier acceptance scan
    correct: true
  - text: An internal packing request
    note: A packing request records intent before carrier handoff.
  reference_answer: A packing request records intent before carrier handoff.
  difficulty: 4
- key: retry-desk-classify
  concept: tool-using-agents
  kind: check
  dimension: application
  format: numeric
  prompt: Out of 20 proposed calls, 4 fail validation and 3 more lack permission. How many reach execution?
  answer: 13
  tolerance: 0
  reference_answer: 20 − 4 − 3 = 13.
  difficulty: 2
  case_of: desk-classify
- key: retry-desk-repair
  concept: tool-using-agents
  kind: check
  dimension: application
  difficulty: 2
  prompt: A service confirms 4 of 7 accepted jobs are complete. How many are still unresolved?
  reference_answer: Acceptance alone does not settle the other three.
  format: numeric
  answer: 3
  tolerance: 0
  case_of: desk-repair
- key: desk-rule
  concept: tool-using-agents
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Who actually executes a proposed tool operation in this architecture?
  reference_answer: A proposal is data until the application authorizes and runs it.
  format: blanks
  text: 'Answer: {{Application code}}'
  decoys:
  - The text of the proposal
- key: tool-using-agents-distinguish-1
  concept: tool-using-agents
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which jobs are best done by a fixed sequence in ordinary code, and which need an agent, where the model
    picks each next step?
  groups:
    Fixed sequence:
    - 'Each night: total the sales, mail the sum'
    - Shrink every new photo to 800 pixels wide
    Agent:
    - Find why a build fails, clue by clue
    - Trace a lost parcel through any leads
  replies:
  - piece: 'Each night: total the sales, mail the sum'
    note: The same two steps every time.
  - piece: Shrink every new photo to 800 pixels wide
    note: One known step for each photo.
  - piece: Find why a build fails, clue by clue
    note: What to open next depends on the last error.
  - piece: Trace a lost parcel through any leads
    note: Each reply decides whom to ask next.
  reference_answer: If the steps are known in advance, write them as code. Use an agent when the next step depends
    on what was just found.
  difficulty: 3
retired:
- tool-using-agents-recall-1
- tool-using-agents-recall-2
- tool-using-agents-apply-1
- agent-permissions-recall-1
- agent-permissions-recall-2
- agent-permissions-apply-1
- tool-using-agents-connect-1
- tool-using-agents-do-1
- tool-using-agents-do-2
- tool-using-agents-solve-3
- agent-permissions-do-1
- agent-permissions-do-2
- agent-permissions-solve-3
- tool-using-agents-transfer-1
- agent-permissions-distinguish-1
- agent-permissions-transfer-1
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: tool-using-agents -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

A tool is a function the application can run. The model proposes a name and arguments. Application code validates them, checks authority and executes the call. A receipt supports only the status it actually records. An agent chooses its next step from observations. Fixed workflows follow known steps.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
An accepted job can still fail after queuing.

## Tools {#read}
<!-- locator: Full text -->

**A model writes “sent” in a chat. Where would you look for evidence that a message was accepted?** The sending service receipt.

A tool is a function the application can run. The model proposes a name and arguments. Application code validates them, checks authority and executes the call. A receipt supports only the status it actually records. An agent chooses its next step from observations. Fixed workflows follow known steps.

### Worked example
1. Proposal → Send draft → No effect
2. Accepted → Job queued → Pending
3. Delivery log → Delivered → Confirmed

### Review the claim
The service returned a queue identifier but no delivery confirmation. Report that it was queued. An accepted job can still fail after queuing.

### Try another setting
A shopping bot says the order shipped. What supports that specific claim? Carrier acceptance scan. A packing request records intent before carrier handoff.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
