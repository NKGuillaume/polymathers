---
slug: pr-24-proving-a-loop
title: Proving a loop
objectives:
- What three things must you show?
- What does the invariant give you at the end?
concepts:
- invariant-proof
exercises:
- key: trace
  concept: invariant-proof
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Show it starts true
  - Show it stays true
  - Show it implies the goal
  reference_answer: Show it starts true → Show it stays true → Show it implies the goal
  difficulty: 2
- key: measure
  concept: invariant-proof
  kind: check
  dimension: application
  format: numeric
  prompt: "Invariant starts true, stays true, implies the goal. How many pieces is that?"
  answer: 3
  tolerance: 0
  reference_answer: "Three pieces."
  difficulty: 2
- key: repair
  concept: invariant-proof
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Start, stay, and the goal"
  difficulty: 2
  format: fix
  lines:
  - "The start is enough"
  - "Start, stay, and the goal"
  - The rule still needs a check
  wrong: 0
  fix: "Start, stay, and the goal"
  decoys:
  - "The goal can be skipped"
  replies:
  - piece: "The goal can be skipped"
    note: "An AI skips the link to the goal. Which step fails?"
- key: decision
  concept: invariant-proof
  kind: check
  dimension: application
  prompt: "What must the invariant give at the end?"
  reference_answer: "the goal"
  difficulty: 2
  format: blanks
  text: "The answer is {{the goal}}."
  decoys:
  - "only itself"
  replies:
  - piece: "only itself"
    note: "An AI skips the link to the goal. Which step fails?"
- key: new-case
  concept: invariant-proof
  kind: check
  dimension: application
  format: numeric
  prompt: "Three pieces shown. Is the loop proved? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Start, stay, goal."
  difficulty: 2
- key: another-trace
  concept: invariant-proof
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "An invariant is true throughout and says nothing about the answer. Which piece is missing?"
  reference_answer: "The link to the goal"
  difficulty: 2
  options:
  - text: "The link to the goal"
    correct: true
  - text: "The start"
    note: "An AI skips the link to the goal. Which step fails?"
- key: another-measure
  concept: invariant-proof
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Invariant starts true, stays true, implies the goal. How many pieces is that?"
  answer: 3
  tolerance: 0
  reference_answer: "Three pieces."
  difficulty: 2
- key: another-repair
  concept: invariant-proof
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Three pieces shown. Is the loop proved? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Start, stay, goal."
  difficulty: 2
- key: another-decision
  concept: invariant-proof
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Three pieces shown. Is the loop proved? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Start, stay, goal."
  difficulty: 2
- key: another-new-case
  concept: invariant-proof
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Three pieces shown. Is the loop proved? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Start, stay, goal."
  difficulty: 2
- key: count
  concept: invariant-proof
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "How many pieces?"
  reference_answer: "Three pieces."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{3}}"
- key: reason
  concept: invariant-proof
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which proof is complete?"
  reference_answer: "The goal is the third piece."
  difficulty: 2
  format: choice
  options:
  - text: "Start, stay, and the goal"
    correct: true
  - text: "Start only"
    note: "The goal is the third piece."
- key: elsewhere
  concept: invariant-proof
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Three pieces shown. Is the loop proved? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Start, stay, goal."
  difficulty: 2
- key: first
  concept: invariant-proof
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A loop invariant holds but never mentions the result. Which piece is missing?"
  reference_answer: "Three pieces."
  difficulty: 2
  format: choice
  options:
  - text: "The link to the goal"
    correct: true
  - text: "The stay"
    note: "Three pieces."
- key: sequence
  concept: invariant-proof
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Show it starts true
  - Show it stays true
  - Show it implies the goal
  reference_answer: Show it starts true → Show it stays true → Show it implies the goal
  difficulty: 2
  stage: apply
---

## Proving a loop {#prediction}
<!-- locator: Proving a loop -->
<!-- concept: invariant-proof -->
<!-- short -->

An AI shows the invariant starts true and stops. What is missing?

### Try it
An AI shows the invariant starts true and stops. What is missing?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: invariant-proof -->
<!-- short -->

Show the invariant starts true, stays true, and implies the goal when the loop ends.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: invariant-proof -->
<!-- short -->

**An AI skips the link to the goal. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The end matters. A true invariant that does not imply the goal proves nothing about the goal.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would the invariant need to say so the goal follows?

## Proving a loop {#read}
<!-- locator: Full text -->

**An AI shows the invariant starts true and stops. What is missing?** Show the invariant starts true, stays true, and implies the goal when the loop ends.

1. Show it starts true
2. Show it stays true
3. Show it implies the goal

**Invariant starts true, stays true, implies the goal. How many pieces is that?** Three pieces.

The end matters. A true invariant that does not imply the goal proves nothing about the goal.

**What must the invariant give at the end?** the goal

### Compare the outcomes
True throughout, silent on the goal. The loop is not proved.

**Watch for this mistake.** An AI skips the link to the goal. Which step fails?

**Think back.** What would the invariant need to say so the goal follows?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
