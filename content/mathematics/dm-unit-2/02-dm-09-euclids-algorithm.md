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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Divide the larger by the smaller
  - Replace the larger with the remainder
  - Stop when the remainder is 0
  reference_answer: Divide the larger by the smaller → Replace the larger with the remainder → Stop when the remainder is 0
  difficulty: 2
- key: measure
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: numeric
  prompt: "What is the gcd of 12 and 8?"
  answer: 4
  tolerance: 0
  reference_answer: "12 mod 8 is 4, 8 mod 4 is 0, so 4."
  difficulty: 2
- key: repair
  concept: euclids-algorithm
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI stops at the first remainder. Which step fails?"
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
    note: "An AI stops at the first remainder. Which step fails?"
- key: new-case
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: numeric
  prompt: "What is the gcd of 15 and 10?"
  answer: 5
  tolerance: 0
  reference_answer: "15 mod 10 is 5, 10 mod 5 is 0, so 5."
  difficulty: 2
- key: another-trace
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "Two routes repeat every 18 and 12 minutes. Which loop finds the shared interval?"
  reference_answer: "Replace the larger by the remainder until 0"
  difficulty: 2
  options:
  - text: "Replace the larger by the remainder until 0"
    correct: true
  - text: "Add the two intervals"
    note: "An AI stops at the first remainder. Which step fails?"
- key: another-measure
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. What is the gcd of 12 and 8?"
  answer: 4
  tolerance: 0
  reference_answer: "12 mod 8 is 4, 8 mod 4 is 0, so 4."
  difficulty: 2
- key: another-repair
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. What is the gcd of 15 and 10?"
  answer: 5
  tolerance: 0
  reference_answer: "15 mod 10 is 5, 10 mod 5 is 0, so 5."
  difficulty: 2
- key: another-decision
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. What is the gcd of 15 and 10?"
  answer: 5
  tolerance: 0
  reference_answer: "15 mod 10 is 5, 10 mod 5 is 0, so 5."
  difficulty: 2
- key: another-new-case
  concept: euclids-algorithm
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "What is the gcd of 15 and 10?"
  answer: 5
  tolerance: 0
  reference_answer: "15 mod 10 is 5, 10 mod 5 is 0, so 5."
  difficulty: 2
- key: count
  concept: euclids-algorithm
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "What is the gcd of 12 and 8?"
  reference_answer: "12 mod 8 is 4, 8 mod 4 is 0, so 4."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{4}}"
- key: reason
  concept: euclids-algorithm
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which loop finds the gcd?"
  reference_answer: "The last nonzero remainder is the answer."
  difficulty: 2
  format: choice
  options:
  - text: "Remainders until 0"
    correct: true
  - text: "List every divisor"
    note: "The last nonzero remainder is the answer."
- key: elsewhere
  concept: euclids-algorithm
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. What is the gcd of 15 and 10?"
  answer: 5
  tolerance: 0
  reference_answer: "15 mod 10 is 5, 10 mod 5 is 0, so 5."
  difficulty: 2
- key: first
  concept: euclids-algorithm
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Routes repeat every 18 and 12 minutes. What is the largest shared interval?"
  reference_answer: "Euclid replaces 18 by 6, then 12 by 0."
  difficulty: 2
  format: choice
  options:
  - text: "6"
    correct: true
  - text: "30"
    note: "Euclid replaces 18 by 6, then 12 by 0."
- key: sequence
  concept: euclids-algorithm
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Divide the larger by the smaller
  - Replace the larger with the remainder
  - Stop when the remainder is 0
  reference_answer: Divide the larger by the smaller → Replace the larger with the remainder → Stop when the remainder is 0
  difficulty: 2
  stage: apply
---

## Euclid's algorithm {#prediction}
<!-- locator: Euclid's algorithm -->
<!-- concept: euclids-algorithm -->
<!-- short -->

An AI lists every divisor of both numbers. What shorter loop finds the same answer?

### Try it
An AI lists every divisor of both numbers. What shorter loop finds the same answer?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: euclids-algorithm -->
<!-- short -->

Replace the larger number by the remainder of the larger divided by the smaller. Repeat until the remainder is 0. The last nonzero remainder is the greatest common divisor.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: euclids-algorithm -->
<!-- short -->

**An AI stops at the first remainder. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Repeat until the remainder is 0. The first remainder is not always the answer.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which pair would make the first remainder already the answer?

## Euclid's algorithm {#read}
<!-- locator: Full text -->

**An AI lists every divisor of both numbers. What shorter loop finds the same answer?** Replace the larger number by the remainder of the larger divided by the smaller. Repeat until the remainder is 0. The last nonzero remainder is the greatest common divisor.

1. Divide the larger by the smaller
2. Replace the larger with the remainder
3. Stop when the remainder is 0

**What is the gcd of 12 and 8?** 12 mod 8 is 4, 8 mod 4 is 0, so 4.

Repeat until the remainder is 0. The first remainder is not always the answer.

**What is the last nonzero remainder?** the greatest common divisor

### Compare the outcomes
12 and 8. First remainder is 4, and 8 mod 4 is 0, so 4 is the gcd. Stopping early can miss that.

**Watch for this mistake.** An AI stops at the first remainder. Which step fails?

**Think back.** Which pair would make the first remainder already the answer?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
