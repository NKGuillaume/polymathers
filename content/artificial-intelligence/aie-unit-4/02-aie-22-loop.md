---
slug: aie-22-loop
title: The agent loop
objectives:
- A course lookup reports no seats. What should the next decision use?
concepts:
- ai-loop
exercises:
- key: desk-measure
  concept: ai-loop
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Each completed cycle makes one search and two read calls. How many tool calls occur in four complete cycles?
  answer: 12
  tolerance: 0
  reference_answer: 4 × (1 + 2) = 12.
  difficulty: 2
- key: desk-pair
  concept: ai-loop
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Which category best describes “Request status”?
  typed: false
  text: 'Category: {{Action}}'
  decoys:
  - Observation
  reference_answer: “Request status” belongs under “Action”. An agent loop alternates between a decision, an allowed
    action and an observation.
  difficulty: 2
- key: desk-classify
  concept: ai-loop
  kind: check
  dimension: application
  format: order
  prompt: Replan after a search fails to find a seat.
  reference_answer: Look up the selected course → Observe that no seats remain → Offer a waitlist based on that
    result.
  difficulty: 2
  items:
  - Look up the selected course
  - Observe that no seats remain
  - Offer a waitlist based on that result
- key: desk-repair
  concept: ai-loop
  kind: check
  dimension: application
  format: fix
  prompt: The agent loop. Which statement needs repair?
  lines:
  - A lookup returns “closed”. The plan still promises enrollment.
  - Continue the old plan unchanged.
  wrong: 1
  fix: Offer the permitted alternative.
  decoys:
  - Pretend the lookup succeeded.
  replies:
  - piece: Pretend the lookup succeeded.
    note: The observation invalidates the original plan.
  reference_answer: The observation invalidates the original plan.
  difficulty: 2
- key: desk-contrast
  concept: ai-loop
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A lookup finds no matching student. What can change the next query?
  options:
  - text: A clarified identifier
    correct: true
  - text: A repeated success claim
    note: The observation calls for different input.
  reference_answer: The observation calls for different input.
  difficulty: 3
- key: desk-transfer-case
  concept: ai-loop
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A thermostat sees the room is now at target. What should guide the next action?
  options:
  - text: The new reading
    correct: true
  - text: The initial cold reading
    note: Feedback closes the loop because conditions can change.
  reference_answer: Feedback closes the loop because conditions can change.
  difficulty: 4
- key: retry-desk-classify
  concept: ai-loop
  kind: check
  dimension: recall
  format: numeric
  prompt: A loop performs three rounds of two calls. How many calls in total?
  answer: 6
  tolerance: 0
  reference_answer: 3 × 2 = 6.
  difficulty: 1
  case_of: desk-classify
- key: retry-desk-repair
  concept: ai-loop
  kind: check
  dimension: application
  difficulty: 2
  prompt: A lookup returns a valid answer and the goal is met. What is the useful next step?
  reference_answer: Further calls add cost without a new goal.
  format: choice
  options:
  - text: Report and stop
    correct: true
  - text: Repeat indefinitely
    note: Further calls add cost without a new goal.
  case_of: desk-repair
- key: desk-rule
  concept: ai-loop
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: A search returns two results. What role does this play in a loop?
  reference_answer: It changes available evidence without changing authority.
  format: blanks
  text: 'Answer: {{Observation}}'
  decoys:
  - New permission
---

## Make a prediction {#predict}
<!-- locator: Prediction -->
<!-- concept: ai-loop -->
<!-- short -->



<!-- figure: 1 -->

### Test the idea
<!-- figure: 2 -->

## How it works {#idea}
<!-- locator: How it works -->
<!-- short -->

An agent loop alternates between a decision, an allowed action and an observation. The observation becomes part of the next decision. A rejected request should change the plan. Keep an explicit stop condition so the loop can end.

<!-- task: desk-classify -->

<!-- task: desk-repair -->

### Why this matters
The observation invalidates the original plan.

## The agent loop {#read}
<!-- locator: Full text -->

**A course lookup reports no seats. What should the next decision use?** The returned availability.

An agent loop alternates between a decision, an allowed action and an observation. The observation becomes part of the next decision. A rejected request should change the plan. Keep an explicit stop condition so the loop can end.

### Worked example
1. Request → Look up seat → Wait
2. Observation → Zero seats → Revise
3. Next move → Offer waitlist → Stop

### Review the claim
A lookup returns “closed”. The plan still promises enrollment. Offer the permitted alternative. The observation invalidates the original plan.

### Try another setting
A thermostat sees the room is now at target. What should guide the next action? The new reading. Feedback closes the loop because conditions can change.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Engineering guide](https://developers.openai.com/api/docs/guides/agent-builder-safety)
