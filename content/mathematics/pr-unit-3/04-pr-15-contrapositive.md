---
slug: pr-15-contrapositive
title: Proof by contrapositive
objectives:
- What is the contrapositive?
- When is it easier than the direct proof?
concepts:
- contrapositive
exercises:
- key: trace
  concept: contrapositive
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Negate the end
  - Negate the start
  - Prove the flipped claim
  reference_answer: Negate the end → Negate the start → Prove the flipped claim
  difficulty: 2
- key: measure
  concept: contrapositive
  kind: check
  dimension: application
  format: numeric
  prompt: "Claim is if even then square even. Contrapositive assumes the square is odd. Answer 1 if that is right."
  answer: 1
  tolerance: 0
  reference_answer: "Assume not Q."
  difficulty: 2
- key: repair
  concept: contrapositive
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Flip and negate both"
  difficulty: 2
  format: fix
  lines:
  - "Negate only the start"
  - "Flip and negate both"
  - The rule still needs a check
  wrong: 0
  fix: "Flip and negate both"
  decoys:
  - "The contrapositive is a different claim"
  replies:
  - piece: "The contrapositive is a different claim"
    note: "An AI negates only the start. Which step fails?"
- key: decision
  concept: contrapositive
  kind: check
  dimension: application
  prompt: "What do you assume?"
  reference_answer: "not Q"
  difficulty: 2
  format: blanks
  text: "The answer is {{not Q}}."
  decoys:
  - "P"
  replies:
  - piece: "P"
    note: "An AI negates only the start. Which step fails?"
- key: new-case
  concept: contrapositive
  kind: check
  dimension: application
  format: numeric
  prompt: "Claim is if rain then wet. Contrapositive assumes not wet. Answer 1 if right."
  answer: 1
  tolerance: 0
  reference_answer: "Assume not Q."
  difficulty: 2
- key: another-trace
  concept: contrapositive
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Prove if valid then opens, by contrapositive. Which do you assume?"
  reference_answer: "It does not open"
  difficulty: 2
  options:
  - text: "It does not open"
    correct: true
  - text: "It is valid"
    note: "An AI negates only the start. Which step fails?"
- key: another-measure
  concept: contrapositive
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. Claim is if even then square even. Contrapositive assumes the square is odd. Answer 1 if that is right."
  answer: 1
  tolerance: 0
  reference_answer: "Assume not Q."
  difficulty: 2
- key: another-repair
  concept: contrapositive
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. Claim is if rain then wet. Contrapositive assumes not wet. Answer 1 if right."
  answer: 1
  tolerance: 0
  reference_answer: "Assume not Q."
  difficulty: 2
- key: another-decision
  concept: contrapositive
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. Claim is if rain then wet. Contrapositive assumes not wet. Answer 1 if right."
  answer: 1
  tolerance: 0
  reference_answer: "Assume not Q."
  difficulty: 2
- key: another-new-case
  concept: contrapositive
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "Claim is if rain then wet. Contrapositive assumes not wet. Answer 1 if right."
  answer: 1
  tolerance: 0
  reference_answer: "Assume not Q."
  difficulty: 2
- key: count
  concept: contrapositive
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Contrapositive assumes not Q. Answer 1."
  reference_answer: "Assume not Q."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: contrapositive
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which is the contrapositive?"
  reference_answer: "Flip and negate both."
  difficulty: 2
  format: choice
  options:
  - text: "If not Q then not P"
    correct: true
  - text: "If not P then not Q"
    note: "Flip and negate both."
- key: elsewhere
  concept: contrapositive
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. Claim is if rain then wet. Contrapositive assumes not wet. Answer 1 if right."
  answer: 1
  tolerance: 0
  reference_answer: "Assume not Q."
  difficulty: 2
- key: first
  concept: contrapositive
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Prove if a number is a multiple of 4 then it is even. Which do you assume for the contrapositive?"
  reference_answer: "Assume the end is false."
  difficulty: 2
  format: choice
  options:
  - text: "It is odd"
    correct: true
  - text: "It is a multiple of 4"
    note: "Assume the end is false."
- key: sequence
  concept: contrapositive
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Negate the end
  - Negate the start
  - Prove the flipped claim
  reference_answer: Negate the end → Negate the start → Prove the flipped claim
  difficulty: 2
  stage: apply
---

## Proof by contrapositive {#prediction}
<!-- locator: Proof by contrapositive -->
<!-- concept: contrapositive -->
<!-- short -->

An AI must prove if the file is valid then it opens. Proving the direct way is stuck. What equivalent claim can it prove?

### Try it
An AI must prove if the file is valid then it opens. Proving the direct way is stuck. What equivalent claim can it prove?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: contrapositive -->
<!-- short -->

If P then Q is the same as if not Q then not P. Proving the contrapositive proves the original.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: contrapositive -->
<!-- short -->

**An AI negates only the start. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Flip and negate both. The contrapositive is the same claim.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would the direct proof be easier than the contrapositive?

## Proof by contrapositive {#read}
<!-- locator: Full text -->

**An AI must prove if the file is valid then it opens. Proving the direct way is stuck. What equivalent claim can it prove?** If P then Q is the same as if not Q then not P. Proving the contrapositive proves the original.

1. Negate the end
2. Negate the start
3. Prove the flipped claim

**Claim is if even then square even. Contrapositive assumes the square is odd. Answer 1 if that is right.** Assume not Q.

Flip and negate both. The contrapositive is the same claim.

**What do you assume?** not Q

### Compare the outcomes
Negating only the start gives the inverse, which is not the same claim. The contrapositive flips both.

**Watch for this mistake.** An AI negates only the start. Which step fails?

**Think back.** When would the direct proof be easier than the contrapositive?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
