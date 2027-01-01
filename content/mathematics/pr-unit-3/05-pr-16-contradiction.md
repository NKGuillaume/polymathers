---
slug: pr-16-contradiction
title: Proof by contradiction
objectives:
- What do you assume?
- What must you reach?
concepts:
- proof-by-contradiction
exercises:
- key: trace
  concept: proof-by-contradiction
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Assume the opposite
  - Reason to an impossibility
  - Reject the assumption
  reference_answer: Assume the opposite → Reason to an impossibility → Reject the assumption
  difficulty: 2
- key: measure
  concept: proof-by-contradiction
  kind: check
  dimension: application
  format: numeric
  prompt: "You want to prove there is no largest number. What do you assume? Answer 1 for a largest number."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the opposite."
  difficulty: 2
- key: repair
  concept: proof-by-contradiction
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Assume the opposite"
  difficulty: 2
  format: fix
  lines:
  - "Assume the claim"
  - "Assume the opposite"
  - The rule still needs a check
  wrong: 0
  fix: "Assume the opposite"
  decoys:
  - "Assume nothing"
  replies:
  - piece: "Assume nothing"
    note: "An AI assumes the claim itself. Which step fails?"
- key: decision
  concept: proof-by-contradiction
  kind: check
  dimension: application
  prompt: "What do you reach?"
  reference_answer: "something impossible"
  difficulty: 2
  format: blanks
  text: "The answer is {{something impossible}}."
  decoys:
  - "the claim again"
  replies:
  - piece: "the claim again"
    note: "An AI assumes the claim itself. Which step fails?"
- key: new-case
  concept: proof-by-contradiction
  kind: check
  dimension: application
  format: numeric
  prompt: "Want to prove n is not both even and odd. Assume it is both. Answer 1 if that is the right start."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the opposite."
  difficulty: 2
- key: another-trace
  concept: proof-by-contradiction
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Prove there is no largest prime by contradiction. Which do you assume?"
  reference_answer: "There is a largest prime"
  difficulty: 2
  options:
  - text: "There is a largest prime"
    correct: true
  - text: "There is no largest prime"
    note: "An AI assumes the claim itself. Which step fails?"
- key: another-measure
  concept: proof-by-contradiction
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. You want to prove there is no largest number. What do you assume? Answer 1 for a largest number."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the opposite."
  difficulty: 2
- key: another-repair
  concept: proof-by-contradiction
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Want to prove n is not both even and odd. Assume it is both. Answer 1 if that is the right start."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the opposite."
  difficulty: 2
- key: another-decision
  concept: proof-by-contradiction
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Want to prove n is not both even and odd. Assume it is both. Answer 1 if that is the right start."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the opposite."
  difficulty: 2
- key: another-new-case
  concept: proof-by-contradiction
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Want to prove n is not both even and odd. Assume it is both. Answer 1 if that is the right start."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the opposite."
  difficulty: 2
- key: count
  concept: proof-by-contradiction
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Assume a largest number. Answer 1."
  reference_answer: "Assume the opposite."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: proof-by-contradiction
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which start is a contradiction proof?"
  reference_answer: "You kill the assumption."
  difficulty: 2
  format: choice
  options:
  - text: "Assume the opposite"
    correct: true
  - text: "Assume the claim"
    note: "You kill the assumption."
- key: elsewhere
  concept: proof-by-contradiction
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Want to prove n is not both even and odd. Assume it is both. Answer 1 if that is the right start."
  answer: 1
  tolerance: 0
  reference_answer: "Assume the opposite."
  difficulty: 2
- key: first
  concept: proof-by-contradiction
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Prove the list is not empty by contradiction. Which do you assume?"
  reference_answer: "Assume the opposite of the goal."
  difficulty: 2
  format: choice
  options:
  - text: "The list is empty"
    correct: true
  - text: "The list has an item"
    note: "Assume the opposite of the goal."
- key: sequence
  concept: proof-by-contradiction
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Assume the opposite
  - Reason to an impossibility
  - Reject the assumption
  reference_answer: Assume the opposite → Reason to an impossibility → Reject the assumption
  difficulty: 2
  stage: apply
---

## Proof by contradiction {#prediction}
<!-- locator: Proof by contradiction -->
<!-- concept: proof-by-contradiction -->
<!-- short -->

An AI assumes the claim and reaches something impossible. What should it have assumed?

### Try it
An AI assumes the claim and reaches something impossible. What should it have assumed?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: proof-by-contradiction -->
<!-- short -->

Assume the opposite of what you want. Reach something impossible. Then the assumption is false.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: proof-by-contradiction -->
<!-- short -->

**An AI assumes the claim itself. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Assume the negation. Reaching a contradiction kills the assumption, not the claim.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What would count as the impossible thing?

## Proof by contradiction {#read}
<!-- locator: Full text -->

**An AI assumes the claim and reaches something impossible. What should it have assumed?** Assume the opposite of what you want. Reach something impossible. Then the assumption is false.

1. Assume the opposite
2. Reason to an impossibility
3. Reject the assumption

**You want to prove there is no largest number. What do you assume? Answer 1 for a largest number.** Assume the opposite.

Assume the negation. Reaching a contradiction kills the assumption, not the claim.

**What do you reach?** something impossible

### Compare the outcomes
Assuming the claim and reaching a contradiction would kill the claim. You assume the opposite.

**Watch for this mistake.** An AI assumes the claim itself. Which step fails?

**Think back.** What would count as the impossible thing?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
