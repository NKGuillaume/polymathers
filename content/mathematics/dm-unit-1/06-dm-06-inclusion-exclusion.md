---
slug: dm-06-inclusion-exclusion
title: Inclusion-exclusion
objectives:
- How do you count two groups that overlap?
- What happens if you forget the overlap?
concepts:
- overlapping-groups
exercises:
- key: trace
  concept: overlapping-groups
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Add the two sizes
  - Subtract the overlap once
  - Check a small example
  reference_answer: Add the two sizes then Subtract the overlap once then Check a small example
  difficulty: 2
- key: measure
  concept: overlapping-groups
  kind: check
  dimension: application
  format: numeric
  prompt: "20 in A, 15 in B, 8 in both. How many in A or B?"
  answer: 27
  tolerance: 0
  reference_answer: "20 plus 15 minus 8 is 27."
  difficulty: 2
- key: repair
  concept: overlapping-groups
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Subtract the overlap once"
  difficulty: 2
  format: fix
  lines:
  - "Add and stop"
  - "Subtract the overlap once"
  - The rule still needs a check
  wrong: 0
  fix: "Subtract the overlap once"
  decoys:
  - "Subtract the overlap twice"
  replies:
  - piece: "Subtract the overlap twice"
    note: That is the claim that fails.
- key: decision
  concept: overlapping-groups
  kind: check
  dimension: application
  prompt: "What must you subtract?"
  reference_answer: "the overlap once"
  difficulty: 2
  format: blanks
  text: "The answer is {{the overlap once}}."
  decoys:
  - "each group twice"
  replies:
  - piece: "each group twice"
    note: That is the claim that fails.
- key: new-case
  concept: overlapping-groups
  kind: check
  dimension: application
  format: numeric
  prompt: "10 in A, 10 in B, 4 in both. Union?"
  answer: 16
  tolerance: 0
  reference_answer: "10 plus 10 minus 4 is 16."
  difficulty: 2
- key: another-trace
  concept: overlapping-groups
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Add the two sizes
  - Subtract the overlap once
  - Check a small example
  reference_answer: Add the two sizes then Subtract the overlap once then Check a small example
  difficulty: 2
- key: another-measure
  concept: overlapping-groups
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. 20 in A, 15 in B, 8 in both. How many in A or B?"
  answer: 27
  tolerance: 0
  reference_answer: "20 plus 15 minus 8 is 27."
  difficulty: 2
- key: another-repair
  concept: overlapping-groups
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Subtract the overlap once"
  difficulty: 2
  lines:
  - "Add and stop"
  - "Subtract the overlap once"
  - The rule still needs a check
  wrong: 0
  fix: "Subtract the overlap once"
  decoys:
  - "Subtract the overlap twice"
  replies:
  - piece: "Subtract the overlap twice"
    note: That is the claim that fails.
- key: another-decision
  concept: overlapping-groups
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What must you subtract?"
  reference_answer: "the overlap once"
  difficulty: 2
  text: "The answer is {{the overlap once}}."
  decoys:
  - "each group twice"
  replies:
  - piece: "each group twice"
    note: That is the claim that fails.
- key: another-new-case
  concept: overlapping-groups
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "10 in A, 10 in B, 4 in both. Union?"
  answer: 16
  tolerance: 0
  reference_answer: "10 plus 10 minus 4 is 16."
  difficulty: 2
- key: first
  concept: overlapping-groups
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. 10 in A, 10 in B, 4 in both. Union?"
  answer: 16
  tolerance: 0
  reference_answer: "10 plus 10 minus 4 is 16."
  difficulty: 2
- key: reason
  concept: overlapping-groups
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which formula fits an overlap?"
  options:
  - text: "Add then subtract once"
    correct: true
  - text: "Add and stop"
    note: That is the claim that fails.
  reference_answer: "Add then subtract once"
  difficulty: 2
- key: elsewhere
  concept: overlapping-groups
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. 10 in A, 10 in B, 4 in both. Union?"
  answer: 16
  tolerance: 0
  reference_answer: "10 plus 10 minus 4 is 16."
  difficulty: 2
- key: count
  concept: overlapping-groups
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "20 in A, 15 in B, 8 in both. How many in A or B?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{27}}"
- key: sequence
  concept: overlapping-groups
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Add the two sizes
  - Subtract the overlap once
  - Check a small example
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Inclusion-exclusion {#prediction}
<!-- locator: Inclusion-exclusion -->
<!-- concept: overlapping-groups -->
<!-- short -->

An AI adds 20 red and 15 blue and says 35. 8 are both. What is the real total?

### Try it
An AI adds 20 red and 15 blue and says 35. 8 are both. What is the real total?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: overlapping-groups -->
<!-- short -->

Add the sizes, then subtract the overlap once. Forgetting the overlap counts those items twice.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: overlapping-groups -->
<!-- short -->

**An AI adds the groups and stops. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Add the sizes, then subtract the overlap once. Forgetting the overlap counts those items twice.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Inclusion-exclusion {#read}
<!-- locator: Full text -->

**An AI adds 20 red and 15 blue and says 35. 8 are both. What is the real total?** Add the sizes, then subtract the overlap once. Forgetting the overlap counts those items twice.

An AI adds the groups and stops. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
