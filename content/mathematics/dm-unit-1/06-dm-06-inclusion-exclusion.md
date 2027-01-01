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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Add the two sizes
  - Subtract the overlap once
  - Check a small example
  reference_answer: Add the two sizes → Subtract the overlap once → Check a small example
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI adds the groups and stops. Which step fails?"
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
    note: "An AI adds the groups and stops. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "12 want pepperoni, 9 want mushroom, 4 want both. Which is the union?"
  reference_answer: "12 plus 9 minus 4"
  difficulty: 2
  options:
  - text: "12 plus 9 minus 4"
    correct: true
  - text: "12 plus 9"
    note: "An AI adds the groups and stops. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. 10 in A, 10 in B, 4 in both. Union?"
  answer: 16
  tolerance: 0
  reference_answer: "10 plus 10 minus 4 is 16."
  difficulty: 2
- key: another-decision
  concept: overlapping-groups
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. 10 in A, 10 in B, 4 in both. Union?"
  answer: 16
  tolerance: 0
  reference_answer: "10 plus 10 minus 4 is 16."
  difficulty: 2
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
- key: count
  concept: overlapping-groups
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "20 in A, 15 in B, 8 in both. How many in A or B?"
  reference_answer: "20 plus 15 minus 8 is 27."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{27}}"
- key: reason
  concept: overlapping-groups
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which formula fits an overlap?"
  reference_answer: "The overlap was counted twice."
  difficulty: 2
  format: choice
  options:
  - text: "Add then subtract once"
    correct: true
  - text: "Add and stop"
    note: "The overlap was counted twice."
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
- key: first
  concept: overlapping-groups
  kind: end_check
  stage: apply
  dimension: application
  prompt: "A class has 10 in choir and 10 in band, 4 in both. How many students is that?"
  reference_answer: "Forgetting the 4 counts those students twice."
  difficulty: 2
  format: choice
  options:
  - text: "16"
    correct: true
  - text: "20"
    note: "Forgetting the 4 counts those students twice."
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
  reference_answer: Add the two sizes → Subtract the overlap once → Check a small example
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
Subtract the overlap once. Adding and stopping counts the both-group twice.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What third set would make a single subtraction not enough?

## Inclusion-exclusion {#read}
<!-- locator: Full text -->

**An AI adds 20 red and 15 blue and says 35. 8 are both. What is the real total?** Add the sizes, then subtract the overlap once. Forgetting the overlap counts those items twice.

1. Add the two sizes
2. Subtract the overlap once
3. Check a small example

**20 in A, 15 in B, 8 in both. How many in A or B?** 20 plus 15 minus 8 is 27.

Subtract the overlap once. Adding and stopping counts the both-group twice.

**What must you subtract?** the overlap once

### Compare the outcomes
20 plus 15 is 35, but 8 people were in both piles. The real total is 27.

**Watch for this mistake.** An AI adds the groups and stops. Which step fails?

**Think back.** What third set would make a single subtraction not enough?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
