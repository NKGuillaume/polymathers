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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - List every state
  - List every event
  - Find the event with no arrow
  reference_answer: List every state → List every event → Find the event with no arrow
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI draws only the happy path. Which step fails?"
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
    note: "An AI draws only the happy path. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "The seating plan locks after the final count, and no event reopens it. What was missing?"
  reference_answer: "An event that leaves the locked state"
  difficulty: 2
  options:
  - text: "An event that leaves the locked state"
    correct: true
  - text: "Another guest"
    note: "An AI draws only the happy path. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. Lock after 2 wrong tries. Which try enters the lock?"
  answer: 2
  tolerance: 0
  reference_answer: "The second wrong try."
  difficulty: 2
- key: another-decision
  concept: state-machines
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Lock after 2 wrong tries. Which try enters the lock?"
  answer: 2
  tolerance: 0
  reference_answer: "The second wrong try."
  difficulty: 2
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
- key: count
  concept: state-machines
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Three wrong tries. Which try enters the lock?"
  reference_answer: "The third wrong try enters the lock."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: state-machines
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which state needs a way out?"
  reference_answer: "A state with no arrow out is a trap."
  difficulty: 2
  format: choice
  options:
  - text: "The lock with no unlock"
    correct: true
  - text: "The logged-in state"
    note: "A state with no arrow out is a trap."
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
- key: first
  concept: state-machines
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A gate locks after two bad codes. Which attempt enters the lock?"
  reference_answer: "The second bad code is the trap."
  difficulty: 2
  format: choice
  options:
  - text: "2"
    correct: true
  - text: "1"
    note: "The second bad code is the trap."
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
  reference_answer: List every state → List every event → Find the event with no arrow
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

List every state first, then every event. A missing arrow is a state nobody planned for.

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
Find the event with no arrow. The happy path hides the lock.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What event would you add so the locked account can return?

## State machines {#read}
<!-- locator: Full text -->

**An account locks after three wrong tries, and nothing can unlock it. Which state was missing?** List every state first, then every event. A missing arrow is a state nobody planned for.

1. List every state
2. List every event
3. Find the event with no arrow

**Three wrong tries lock the account. How many wrong tries is the lock state?** The third wrong try enters the lock.

Find the event with no arrow. The happy path hides the lock.

**What was missing?** an unlock arrow

### Compare the outcomes
The lock has no unlock. Drawing only login and logout hid that state.

**Watch for this mistake.** An AI draws only the happy path. Which step fails?

**Think back.** What event would you add so the locked account can return?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
