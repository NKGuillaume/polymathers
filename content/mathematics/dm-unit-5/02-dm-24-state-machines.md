---
slug: dm-24-state-machines
title: State machines
objectives:
- What state did nobody plan for?
- What event has no arrow?
concepts:
- state-machines
exercises:
- key: trace
  concept: state-machines
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - List every state
  - List every event
  - Find the event with no arrow
  reference_answer: List every state then List every event then Find the event with no arrow
  difficulty: 2
- key: measure
  concept: state-machines
  kind: check
  dimension: application
  format: numeric
  prompt: "Three wrong tries lock the account. How many wrong tries is the lock state?"
  answer: 3
  tolerance: 0
  reference_answer: "The third wrong try enters the lock."
  difficulty: 2
- key: repair
  concept: state-machines
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Find the event with no arrow"
  difficulty: 2
  format: fix
  lines:
  - "Draw only the happy path"
  - "Find the event with no arrow"
  - The rule still needs a check
  wrong: 0
  fix: "Find the event with no arrow"
  decoys:
  - "Skip the locked state"
  replies:
  - piece: "Skip the locked state"
    note: That is the claim that fails.
- key: decision
  concept: state-machines
  kind: check
  dimension: application
  prompt: "What was missing?"
  reference_answer: "an unlock arrow"
  difficulty: 2
  format: blanks
  text: "The answer is {{an unlock arrow}}."
  decoys:
  - "another login"
  replies:
  - piece: "another login"
    note: That is the claim that fails.
- key: new-case
  concept: state-machines
  kind: check
  dimension: application
  format: numeric
  prompt: "Lock after 2 wrong tries. Which try enters the lock?"
  answer: 2
  tolerance: 0
  reference_answer: "The second wrong try."
  difficulty: 2
- key: another-trace
  concept: state-machines
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - List every state
  - List every event
  - Find the event with no arrow
  reference_answer: List every state then List every event then Find the event with no arrow
  difficulty: 2
- key: another-measure
  concept: state-machines
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Three wrong tries lock the account. How many wrong tries is the lock state?"
  answer: 3
  tolerance: 0
  reference_answer: "The third wrong try enters the lock."
  difficulty: 2
- key: another-repair
  concept: state-machines
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Find the event with no arrow"
  difficulty: 2
  lines:
  - "Draw only the happy path"
  - "Find the event with no arrow"
  - The rule still needs a check
  wrong: 0
  fix: "Find the event with no arrow"
  decoys:
  - "Skip the locked state"
  replies:
  - piece: "Skip the locked state"
    note: That is the claim that fails.
- key: another-decision
  concept: state-machines
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What was missing?"
  reference_answer: "an unlock arrow"
  difficulty: 2
  text: "The answer is {{an unlock arrow}}."
  decoys:
  - "another login"
  replies:
  - piece: "another login"
    note: That is the claim that fails.
- key: another-new-case
  concept: state-machines
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Lock after 2 wrong tries. Which try enters the lock?"
  answer: 2
  tolerance: 0
  reference_answer: "The second wrong try."
  difficulty: 2
- key: first
  concept: state-machines
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. Lock after 2 wrong tries. Which try enters the lock?"
  answer: 2
  tolerance: 0
  reference_answer: "The second wrong try."
  difficulty: 2
- key: reason
  concept: state-machines
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which state needs a way out?"
  options:
  - text: "The lock with no unlock"
    correct: true
  - text: "The logged-in state"
    note: That is the claim that fails.
  reference_answer: "The lock with no unlock"
  difficulty: 2
- key: elsewhere
  concept: state-machines
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Lock after 2 wrong tries. Which try enters the lock?"
  answer: 2
  tolerance: 0
  reference_answer: "The second wrong try."
  difficulty: 2
- key: count
  concept: state-machines
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Three wrong tries lock the account. How many wrong tries is the lock state?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: sequence
  concept: state-machines
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List every state
  - List every event
  - Find the event with no arrow
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## State machines {#prediction}
<!-- locator: State machines -->
<!-- concept: state-machines -->
<!-- short -->

An account locks after three wrong tries, and nothing can unlock it. Which state was missing?

### Try it
An account locks after three wrong tries, and nothing can unlock it. Which state was missing?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: state-machines -->
<!-- short -->

List every state first, then every event. A missing arrow is a state nobody planned for. The lock with no unlock is that state.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: state-machines -->
<!-- short -->

**An AI draws only the happy path. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
List every state first, then every event. A missing arrow is a state nobody planned for. The lock with no unlock is that state.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## State machines {#read}
<!-- locator: Full text -->

**An account locks after three wrong tries, and nothing can unlock it. Which state was missing?** List every state first, then every event. A missing arrow is a state nobody planned for. The lock with no unlock is that state.

An AI draws only the happy path. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
