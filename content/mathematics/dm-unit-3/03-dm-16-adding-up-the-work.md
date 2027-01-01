---
slug: dm-16-adding-up-the-work
title: Adding up the work
objectives:
- How do you add the cost of a loop that shrinks?
- What is the total, not the last step?
concepts:
- arithmetic-sums
exercises:
- key: trace
  concept: arithmetic-sums
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - List the cost of each pass
  - Add them
  - Compare to the last pass alone
  reference_answer: List the cost of each pass → Add them → Compare to the last pass alone
  difficulty: 2
- key: measure
  concept: arithmetic-sums
  kind: check
  dimension: application
  format: numeric
  prompt: "Passes cost 4, 3, 2, 1. What is the total?"
  answer: 10
  tolerance: 0
  reference_answer: "4 plus 3 plus 2 plus 1 is 10."
  difficulty: 2
- key: repair
  concept: arithmetic-sums
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Add every pass"
  difficulty: 2
  format: fix
  lines:
  - "Report only the last pass"
  - "Add every pass"
  - The rule still needs a check
  wrong: 0
  fix: "Add every pass"
  decoys:
  - "Multiply the passes"
  replies:
  - piece: "Multiply the passes"
    note: "An AI reports only the last pass. Which step fails?"
- key: decision
  concept: arithmetic-sums
  kind: check
  dimension: application
  prompt: "What is the total, not the last step?"
  reference_answer: "the sum of the passes"
  difficulty: 2
  format: blanks
  text: "The answer is {{the sum of the passes}}."
  decoys:
  - "the last pass"
  replies:
  - piece: "the last pass"
    note: "An AI reports only the last pass. Which step fails?"
- key: new-case
  concept: arithmetic-sums
  kind: check
  dimension: application
  format: numeric
  prompt: "Passes cost 3, 2, 1. Total?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 2 plus 1 is 6."
  difficulty: 2
- key: another-trace
  concept: arithmetic-sums
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "The finder spends 5, then 4, then 3, then 2, then 1. Which number is the whole job?"
  reference_answer: "The sum, 15"
  difficulty: 2
  options:
  - text: "The sum, 15"
    correct: true
  - text: "The last pass, 1"
    note: "An AI reports only the last pass. Which step fails?"
- key: another-measure
  concept: arithmetic-sums
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Passes cost 4, 3, 2, 1. What is the total?"
  answer: 10
  tolerance: 0
  reference_answer: "4 plus 3 plus 2 plus 1 is 10."
  difficulty: 2
- key: another-repair
  concept: arithmetic-sums
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Passes cost 3, 2, 1. Total?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 2 plus 1 is 6."
  difficulty: 2
- key: another-decision
  concept: arithmetic-sums
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Passes cost 3, 2, 1. Total?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 2 plus 1 is 6."
  difficulty: 2
- key: another-new-case
  concept: arithmetic-sums
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Passes cost 3, 2, 1. Total?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 2 plus 1 is 6."
  difficulty: 2
- key: count
  concept: arithmetic-sums
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Passes cost 4, 3, 2, 1. What is the total?"
  reference_answer: "4 plus 3 plus 2 plus 1 is 10."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{10}}"
- key: reason
  concept: arithmetic-sums
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which number is the work?"
  reference_answer: "The job is the sum."
  difficulty: 2
  format: choice
  options:
  - text: "The sum of the passes"
    correct: true
  - text: "The last pass alone"
    note: "The job is the sum."
- key: elsewhere
  concept: arithmetic-sums
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Passes cost 3, 2, 1. Total?"
  answer: 6
  tolerance: 0
  reference_answer: "3 plus 2 plus 1 is 6."
  difficulty: 2
- key: first
  concept: arithmetic-sums
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A loop costs 6 then 5 then 4 then 3 then 2 then 1. What is the work?"
  reference_answer: "The last pass is 1. The job is 21."
  difficulty: 2
  format: choice
  options:
  - text: "21"
    correct: true
  - text: "1"
    note: "The last pass is 1. The job is 21."
- key: sequence
  concept: arithmetic-sums
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - List the cost of each pass
  - Add them
  - Compare to the last pass alone
  reference_answer: List the cost of each pass → Add them → Compare to the last pass alone
  difficulty: 2
  stage: apply
---

## Adding up the work {#prediction}
<!-- locator: Adding up the work -->
<!-- concept: arithmetic-sums -->
<!-- short -->

An AI reports the cost of the last pass and calls it the total. What did it leave out?

### Try it
An AI reports the cost of the last pass and calls it the total. What did it leave out?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: arithmetic-sums -->
<!-- short -->

A loop that does n, then n-1, then n-2, totals the sum of the passes. The total is the sum, not the last term.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: arithmetic-sums -->
<!-- short -->

**An AI reports only the last pass. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Add every pass. The last pass is the smallest piece, not the job.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which pass is the largest, and why is it still not the total?

## Adding up the work {#read}
<!-- locator: Full text -->

**An AI reports the cost of the last pass and calls it the total. What did it leave out?** A loop that does n, then n-1, then n-2, totals the sum of the passes. The total is the sum, not the last term.

1. List the cost of each pass
2. Add them
3. Compare to the last pass alone

**Passes cost 4, 3, 2, 1. What is the total?** 4 plus 3 plus 2 plus 1 is 10.

Add every pass. The last pass is the smallest piece, not the job.

**What is the total, not the last step?** the sum of the passes

### Compare the outcomes
Last pass is 1. The job was 10. Reporting 1 hides the work.

**Watch for this mistake.** An AI reports only the last pass. Which step fails?

**Think back.** Which pass is the largest, and why is it still not the total?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
