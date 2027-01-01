---
slug: pr-06-order-of-every-and-some
title: Order of every and some
objectives:
- Does the order of every and some change the claim?
- Which reading is stronger?
concepts:
- quantifier-order
exercises:
- key: trace
  concept: quantifier-order
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Read who is chosen first
  - Read who is chosen second
  - Check a case where they differ
  reference_answer: Read who is chosen first → Read who is chosen second → Check a case where they differ
  difficulty: 2
- key: measure
  concept: quantifier-order
  kind: check
  dimension: application
  format: numeric
  prompt: "Three databases, one shared backup. Does every-has-a-backup hold? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each has a backup, even if it is the same one."
  difficulty: 2
- key: repair
  concept: quantifier-order
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "The order changes the claim"
  difficulty: 2
  format: fix
  lines:
  - "Every and some can swap freely"
  - "The order changes the claim"
  - The rule still needs a check
  wrong: 0
  fix: "The order changes the claim"
  decoys:
  - "One backup is always weaker"
  replies:
  - piece: "One backup is always weaker"
    note: "An AI swaps every and some and keeps the meaning. Which step fails?"
- key: decision
  concept: quantifier-order
  kind: check
  dimension: application
  prompt: "Which reading is stronger?"
  reference_answer: "one covers all"
  difficulty: 2
  format: blanks
  text: "The answer is {{one covers all}}."
  decoys:
  - "each has its own"
  replies:
  - piece: "each has its own"
    note: "An AI swaps every and some and keeps the meaning. Which step fails?"
- key: new-case
  concept: quantifier-order
  kind: check
  dimension: application
  format: numeric
  prompt: "Each database has its own backup. Does one-covers-all hold? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No single backup covers all."
  difficulty: 2
- key: another-trace
  concept: quantifier-order
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "The report says every database has a backup. It turns out one backup covers them all. Which claim is true?"
  reference_answer: "Both, the stronger one too"
  difficulty: 2
  options:
  - text: "Both, the stronger one too"
    correct: true
  - text: "Only the weaker one"
    note: "An AI swaps every and some and keeps the meaning. Which step fails?"
- key: another-measure
  concept: quantifier-order
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Three databases, one shared backup. Does every-has-a-backup hold? Answer 1 for yes."
  answer: 1
  tolerance: 0
  reference_answer: "Each has a backup, even if it is the same one."
  difficulty: 2
- key: another-repair
  concept: quantifier-order
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Each database has its own backup. Does one-covers-all hold? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No single backup covers all."
  difficulty: 2
- key: another-decision
  concept: quantifier-order
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Each database has its own backup. Does one-covers-all hold? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No single backup covers all."
  difficulty: 2
- key: another-new-case
  concept: quantifier-order
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Each database has its own backup. Does one-covers-all hold? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No single backup covers all."
  difficulty: 2
- key: count
  concept: quantifier-order
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Three databases, one shared backup. Does every-has-a-backup hold? 1 for yes."
  reference_answer: "Each has a backup, even if it is the same one."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: quantifier-order
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which claim is stronger?"
  reference_answer: "One covering all implies each has one."
  difficulty: 2
  format: choice
  options:
  - text: "One backup covers every database"
    correct: true
  - text: "Every database has some backup"
    note: "One covering all implies each has one."
- key: elsewhere
  concept: quantifier-order
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Each database has its own backup. Does one-covers-all hold? Answer 0 for no."
  answer: 0
  tolerance: 0
  reference_answer: "No single backup covers all."
  difficulty: 2
- key: first
  concept: quantifier-order
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Four servers, each with its own backup disk. Does one disk cover all four? 0 for no."
  reference_answer: "Each having one does not mean one covers all."
  difficulty: 2
  format: choice
  options:
  - text: "0"
    correct: true
  - text: "1"
    note: "Each having one does not mean one covers all."
- key: sequence
  concept: quantifier-order
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read who is chosen first
  - Read who is chosen second
  - Check a case where they differ
  reference_answer: Read who is chosen first → Read who is chosen second → Check a case where they differ
  difficulty: 2
  stage: apply
---

## Order of every and some {#prediction}
<!-- locator: Order of every and some -->
<!-- concept: quantifier-order -->
<!-- short -->

An AI says every database has a backup, and one backup covers them all. Are those the same?

### Try it
An AI says every database has a backup, and one backup covers them all. Are those the same?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: quantifier-order -->
<!-- short -->

Every database has a backup means each one has its own. One backup covers all is a different, stronger claim.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: quantifier-order -->
<!-- short -->

**An AI swaps every and some and keeps the meaning. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
The order decides whose choice comes first. Swapping it changes the claim.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which reading survives if each database has a different backup?

## Order of every and some {#read}
<!-- locator: Full text -->

**An AI says every database has a backup, and one backup covers them all. Are those the same?** Every database has a backup means each one has its own. One backup covers all is a different, stronger claim.

1. Read who is chosen first
2. Read who is chosen second
3. Check a case where they differ

**Three databases, one shared backup. Does every-has-a-backup hold? Answer 1 for yes.** Each has a backup, even if it is the same one.

The order decides whose choice comes first. Swapping it changes the claim.

**Which reading is stronger?** one covers all

### Compare the outcomes
Every has a backup can be true while no single backup covers them all. The order is the difference.

**Watch for this mistake.** An AI swaps every and some and keeps the meaning. Which step fails?

**Think back.** Which reading survives if each database has a different backup?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
