---
slug: pr-25-loop-stops
title: Proving a loop stops
objectives:
- What gets smaller on every pass?
- Why must it be a whole number?
concepts:
- termination
exercises:
- key: trace
  concept: termination
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Name a whole-number measure
  - Show it shrinks
  - Show it cannot go below zero
  reference_answer: Name a whole-number measure → Show it shrinks → Show it cannot go below zero
  difficulty: 2
- key: measure
  concept: termination
  kind: check
  dimension: application
  format: numeric
  prompt: "Items left starts at 5 and drops by 1. Does the loop stop? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "A shrinking whole number stops."
  difficulty: 2
- key: repair
  concept: termination
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The measure must shrink"
  difficulty: 2
  format: fix
  lines:
  - "A measure that can grow is fine"
  - "The measure must shrink"
  - The rule still needs a check
  wrong: 0
  fix: "The measure must shrink"
  decoys:
  - "The measure can be negative"
  replies:
  - piece: "The measure can be negative"
    note: "An AI names a measure that can grow. Which step fails?"
- key: decision
  concept: termination
  kind: check
  dimension: application
  prompt: "What forces the stop?"
  reference_answer: "a shrinking whole number"
  difficulty: 2
  format: blanks
  text: "The answer is {{a shrinking whole number}}."
  decoys:
  - "a short-looking loop"
  replies:
  - piece: "a short-looking loop"
    note: "An AI names a measure that can grow. Which step fails?"
- key: new-case
  concept: termination
  kind: check
  dimension: application
  format: numeric
  prompt: "Items left drops by 1 from 3. Does it stop? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It reaches zero."
  difficulty: 2
- key: another-trace
  concept: termination
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A search shrinks the unchecked part by 1 each pass. Does it stop?"
  reference_answer: "Yes"
  difficulty: 2
  options:
  - text: "Yes"
    correct: true
  - text: "No"
    note: "An AI names a measure that can grow. Which step fails?"
- key: another-measure
  concept: termination
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Items left starts at 5 and drops by 1. Does the loop stop? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "A shrinking whole number stops."
  difficulty: 2
- key: another-repair
  concept: termination
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Items left drops by 1 from 3. Does it stop? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It reaches zero."
  difficulty: 2
- key: another-decision
  concept: termination
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Items left drops by 1 from 3. Does it stop? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It reaches zero."
  difficulty: 2
- key: another-new-case
  concept: termination
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Items left drops by 1 from 3. Does it stop? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It reaches zero."
  difficulty: 2
- key: count
  concept: termination
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Items left from 5, drop by 1. Does it stop? 1 for yes."
  reference_answer: "A shrinking whole number stops."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: termination
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which measure proves a stop?"
  reference_answer: "Shrink and stay a whole number."
  difficulty: 2
  format: choice
  options:
  - text: "A shrinking whole number"
    correct: true
  - text: "A measure that can grow"
    note: "Shrink and stay a whole number."
- key: elsewhere
  concept: termination
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Items left drops by 1 from 3. Does it stop? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "It reaches zero."
  difficulty: 2
- key: first
  concept: termination
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Unchecked items drop by 1 each pass from 4. Does the search stop? 1 for yes."
  reference_answer: "It reaches zero."
  difficulty: 2
  format: choice
  options:
  - text: "1"
    correct: true
  - text: "0"
    note: "It reaches zero."
- key: sequence
  concept: termination
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Name a whole-number measure
  - Show it shrinks
  - Show it cannot go below zero
  reference_answer: Name a whole-number measure → Show it shrinks → Show it cannot go below zero
  difficulty: 2
  stage: apply
---

## Proving a loop stops {#prediction}
<!-- locator: Proving a loop stops -->
<!-- concept: termination -->
<!-- short -->

An AI says the loop stops because it looks short. What measure has to shrink?

### Try it
An AI says the loop stops because it looks short. What measure has to shrink?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: termination -->
<!-- short -->

Name a whole-number measure that gets smaller on every pass and cannot go below zero. That forces the loop to stop.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: termination -->
<!-- short -->

**An AI names a measure that can grow. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
A shrinking whole number stops. A measure that can grow does not.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What measure would fail to prove the loop stops?

## Proving a loop stops {#read}
<!-- locator: Full text -->

**An AI says the loop stops because it looks short. What measure has to shrink?** Name a whole-number measure that gets smaller on every pass and cannot go below zero. That forces the loop to stop.

1. Name a whole-number measure
2. Show it shrinks
3. Show it cannot go below zero

**Items left starts at 5 and drops by 1. Does the loop stop? Answer 1 for yes.** A shrinking whole number stops.

A shrinking whole number stops. A measure that can grow does not.

**What forces the stop?** a shrinking whole number

### Compare the outcomes
Looks short is not a proof. A shrinking count of items left is.

**Watch for this mistake.** An AI names a measure that can grow. Which step fails?

**Think back.** What measure would fail to prove the loop stops?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
