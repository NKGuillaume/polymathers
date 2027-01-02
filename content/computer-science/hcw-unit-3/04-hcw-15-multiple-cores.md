---
slug: hcw-15-multiple-cores
title: Multiple cores
objectives:
- When do two cores help?
- When do they wait on each other?
concepts:
- hcw-cores
exercises:
- key: trace
  concept: hcw-cores
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Split the work
  - Ask if they share data
  - Count the waits
  reference_answer: Split the work → Ask if they share data → Count the waits
  difficulty: 2
- key: measure
  concept: hcw-cores
  kind: check
  dimension: application
  format: numeric
  prompt: "Two independent jobs, two cores. What fraction of the time, as a number of cores used well? Answer 2."
  answer: 2
  tolerance: 0
  reference_answer: "Two cores, two jobs."
  difficulty: 2
- key: repair
  concept: hcw-cores
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Shared data makes one wait"
  difficulty: 2
  format: fix
  lines:
  - "Two cores always halve the time"
  - "Shared data makes one wait"
  - The rule still needs a check
  wrong: 0
  fix: "Shared data makes one wait"
  decoys:
  - "Cores cannot share"
  replies:
  - piece: "Cores cannot share"
    note: "An AI says two cores always halve it. Which step fails?"
- key: decision
  concept: hcw-cores
  kind: check
  dimension: application
  prompt: "When do two cores wait?"
  reference_answer: "when they need the same data"
  difficulty: 2
  format: blanks
  text: "The answer is {{when they need the same data}}."
  decoys:
  - "when the work is separate"
  replies:
  - piece: "when the work is separate"
    note: "An AI says two cores always halve it. Which step fails?"
- key: new-case
  concept: hcw-cores
  kind: check
  dimension: application
  format: numeric
  prompt: "One shared counter, two cores. How many can update it at once?"
  answer: 1
  tolerance: 0
  reference_answer: "One waits."
  difficulty: 2
- key: another-trace
  concept: hcw-cores
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Two players update one score. Do two cores halve that?"
  reference_answer: "No, they share the score"
  difficulty: 2
  options:
  - text: "No, they share the score"
    correct: true
  - text: "Yes, always"
    note: "An AI says two cores always halve it. Which step fails?"
- key: another-measure
  concept: hcw-cores
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Two independent jobs, two cores. What fraction of the time, as a number of cores used well? Answer 2."
  answer: 2
  tolerance: 0
  reference_answer: "Two cores, two jobs."
  difficulty: 2
- key: another-repair
  concept: hcw-cores
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. One shared counter, two cores. How many can update it at once?"
  answer: 1
  tolerance: 0
  reference_answer: "One waits."
  difficulty: 2
- key: another-decision
  concept: hcw-cores
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. One shared counter, two cores. How many can update it at once?"
  answer: 1
  tolerance: 0
  reference_answer: "One waits."
  difficulty: 2
- key: another-new-case
  concept: hcw-cores
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "One shared counter, two cores. How many can update it at once?"
  answer: 1
  tolerance: 0
  reference_answer: "One waits."
  difficulty: 2
- key: count
  concept: hcw-cores
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Two independent jobs. Cores used well?"
  reference_answer: "Two cores, two jobs."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{2}}"
- key: reason
  concept: hcw-cores
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which job scales?"
  reference_answer: "Shared data serializes."
  difficulty: 2
  format: choice
  options:
  - text: "Two separate pictures"
    correct: true
  - text: "One shared counter"
    note: "Shared data serializes."
- key: elsewhere
  concept: hcw-cores
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. One shared counter, two cores. How many can update it at once?"
  answer: 1
  tolerance: 0
  reference_answer: "One waits."
  difficulty: 2
- key: first
  concept: hcw-cores
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Rendering two frames. Do two cores help?"
  reference_answer: "Separate work scales."
  difficulty: 2
  format: choice
  options:
  - text: "Yes"
    correct: true
  - text: "No"
    note: "Separate work scales."
- key: sequence
  concept: hcw-cores
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Split the work
  - Ask if they share data
  - Count the waits
  reference_answer: Split the work → Ask if they share data → Count the waits
  difficulty: 2
  stage: apply
---

## Multiple cores {#prediction}
<!-- locator: Multiple cores -->
<!-- concept: hcw-cores -->
<!-- short -->

An AI says two cores always halve the time. When do they not?

### Try it
An AI says two cores always halve the time. When do they not?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: hcw-cores -->
<!-- short -->

Two cores run two things at once, until they need the same data. Then one waits.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: hcw-cores -->
<!-- short -->

**An AI says two cores always halve it. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Separate work halves. Shared data does not.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which job would two cores not speed up?

## Multiple cores {#read}
<!-- locator: Full text -->

**An AI says two cores always halve the time. When do they not?** Two cores run two things at once, until they need the same data. Then one waits.

1. Split the work
2. Ask if they share data
3. Count the waits

**Two independent jobs, two cores. What fraction of the time, as a number of cores used well? Answer 2.** Two cores, two jobs.

Separate work halves. Shared data does not.

**When do two cores wait?** when they need the same data

### Compare the outcomes
Two cores, one counter. One waits. Halving assumed no sharing.

**Watch for this mistake.** An AI says two cores always halve it. Which step fails?

**Think back.** Which job would two cores not speed up?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
