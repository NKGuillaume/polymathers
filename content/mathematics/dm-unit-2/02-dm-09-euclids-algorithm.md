---
slug: dm-09-euclids-algorithm
title: Euclid's algorithm
objectives:
- How do you find the largest shared divisor?
- Why does replacing the larger by the remainder work?
concepts:
- euclids-algorithm
exercises:
- key: trace
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Divide the larger by the smaller
  - Replace the larger with the remainder
  - Stop when the remainder is 0
  reference_answer: Divide the larger by the smaller then Replace the larger with the remainder then Stop when the remainder is 0
  difficulty: 2
- key: measure
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: numeric
  prompt: "gcd of 12 and 8?"
  answer: 4
  tolerance: 0
  reference_answer: "12 mod 8 is 4, 8 mod 4 is 0, so 4."
  difficulty: 2
- key: repair
  concept: euclids-algorithm
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Repeat until the remainder is 0"
  difficulty: 2
  format: fix
  lines:
  - "Stop at the first remainder"
  - "Repeat until the remainder is 0"
  - The rule still needs a check
  wrong: 0
  fix: "Repeat until the remainder is 0"
  decoys:
  - "Add the two numbers"
  replies:
  - piece: "Add the two numbers"
    note: That is the claim that fails.
- key: decision
  concept: euclids-algorithm
  kind: check
  dimension: application
  prompt: "What is the last nonzero remainder?"
  reference_answer: "the greatest common divisor"
  difficulty: 2
  format: blanks
  text: "The answer is {{the greatest common divisor}}."
  decoys:
  - "the product"
  replies:
  - piece: "the product"
    note: That is the claim that fails.
- key: new-case
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: numeric
  prompt: "gcd of 15 and 10?"
  answer: 5
  tolerance: 0
  reference_answer: "15 mod 10 is 5, 10 mod 5 is 0, so 5."
  difficulty: 2
- key: another-trace
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Divide the larger by the smaller
  - Replace the larger with the remainder
  - Stop when the remainder is 0
  reference_answer: Divide the larger by the smaller then Replace the larger with the remainder then Stop when the remainder is 0
  difficulty: 2
- key: another-measure
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. gcd of 12 and 8?"
  answer: 4
  tolerance: 0
  reference_answer: "12 mod 8 is 4, 8 mod 4 is 0, so 4."
  difficulty: 2
- key: another-repair
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Repeat until the remainder is 0"
  difficulty: 2
  lines:
  - "Stop at the first remainder"
  - "Repeat until the remainder is 0"
  - The rule still needs a check
  wrong: 0
  fix: "Repeat until the remainder is 0"
  decoys:
  - "Add the two numbers"
  replies:
  - piece: "Add the two numbers"
    note: That is the claim that fails.
- key: another-decision
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "What is the last nonzero remainder?"
  reference_answer: "the greatest common divisor"
  difficulty: 2
  text: "The answer is {{the greatest common divisor}}."
  decoys:
  - "the product"
  replies:
  - piece: "the product"
    note: That is the claim that fails.
- key: another-new-case
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "gcd of 15 and 10?"
  answer: 5
  tolerance: 0
  reference_answer: "15 mod 10 is 5, 10 mod 5 is 0, so 5."
  difficulty: 2
- key: end-apply
  concept: euclids-algorithm
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. gcd of 15 and 10?"
  answer: 5
  tolerance: 0
  reference_answer: "15 mod 10 is 5, 10 mod 5 is 0, so 5."
  difficulty: 2
- key: end-distinguish
  concept: euclids-algorithm
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which loop finds the gcd?"
  options:
  - text: "Remainders until 0"
    correct: true
  - text: "List every divisor"
    note: That is the claim that fails.
  reference_answer: "Remainders until 0"
  difficulty: 2
- key: end-transfer
  concept: euclids-algorithm
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. gcd of 15 and 10?"
  answer: 5
  tolerance: 0
  reference_answer: "15 mod 10 is 5, 10 mod 5 is 0, so 5."
  difficulty: 2
---

## The claim {#prediction}
<!-- locator: The claim -->
<!-- concept: euclids-algorithm -->
<!-- short -->

An AI lists every divisor of both numbers. What shorter loop finds the same answer?

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: euclids-algorithm -->
<!-- short -->

Replace the larger number by the remainder of the larger divided by the smaller. Repeat until the remainder is 0. The last nonzero remainder is the greatest common divisor.

### Follow the steps
<!-- task: trace -->

### Check a number
<!-- task: measure -->

## Find the weak step {#review}
<!-- locator: Find the weak step -->
<!-- concept: euclids-algorithm -->
<!-- short -->

**An AI stops at the first remainder. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

## Read {#read}
<!-- locator: Read -->
<!-- concept: euclids-algorithm -->

Replace the larger number by the remainder of the larger divided by the smaller. Repeat until the remainder is 0. The last nonzero remainder is the greatest common divisor.

## Go deeper {#go-deeper}
<!-- locator: Go deeper -->
<!-- concept: euclids-algorithm -->

When would this rule fail on a case the lesson did not show?
