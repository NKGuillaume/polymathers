---
slug: dm-08-modular-arithmetic
title: Modular arithmetic
objectives:
- What does a remainder mean?
- When are two numbers the same modulo n?
concepts:
- modular-arithmetic
exercises:
- key: trace
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: order
  prompt: Build the steps in order.
  items:
  - Divide by the modulus
  - Keep the remainder
  - Compare remainders
  reference_answer: Divide by the modulus then Keep the remainder then Compare remainders
  difficulty: 2
- key: measure
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: numeric
  prompt: "What is 17 modulo 12?"
  answer: 5
  tolerance: 0
  reference_answer: "12 goes into 17 once, remainder 5."
  difficulty: 2
- key: repair
  concept: modular-arithmetic
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it.
  reference_answer: "Equal remainders mean the same slot"
  difficulty: 2
  format: fix
  lines:
  - "Equal remainders mean equal numbers"
  - "Equal remainders mean the same slot"
  - The rule still needs a check
  wrong: 0
  fix: "Equal remainders mean the same slot"
  decoys:
  - "Remainders can exceed the modulus"
  replies:
  - piece: "Remainders can exceed the modulus"
    note: That is the claim that fails.
- key: decision
  concept: modular-arithmetic
  kind: check
  dimension: application
  prompt: "When are two times the same hour?"
  reference_answer: "same remainder"
  difficulty: 2
  format: blanks
  text: "The answer is {{same remainder}}."
  decoys:
  - "same size"
  replies:
  - piece: "same size"
    note: That is the claim that fails.
- key: new-case
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: numeric
  prompt: "What is 25 modulo 7?"
  answer: 4
  tolerance: 0
  reference_answer: "7 times 3 is 21, remainder 4."
  difficulty: 2
- key: another-trace
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: order
  case_of: trace
  prompt: Build the same steps on a smaller case.
  items:
  - Divide by the modulus
  - Keep the remainder
  - Compare remainders
  reference_answer: Divide by the modulus then Keep the remainder then Compare remainders
  difficulty: 2
- key: another-measure
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. What is 17 modulo 12?"
  answer: 5
  tolerance: 0
  reference_answer: "12 goes into 17 once, remainder 5."
  difficulty: 2
- key: another-repair
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: fix
  case_of: repair
  prompt: Repair the same claim on a smaller example.
  reference_answer: "Equal remainders mean the same slot"
  difficulty: 2
  lines:
  - "Equal remainders mean equal numbers"
  - "Equal remainders mean the same slot"
  - The rule still needs a check
  wrong: 0
  fix: "Equal remainders mean the same slot"
  decoys:
  - "Remainders can exceed the modulus"
  replies:
  - piece: "Remainders can exceed the modulus"
    note: That is the claim that fails.
- key: another-decision
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: blanks
  case_of: decision
  prompt: "When are two times the same hour?"
  reference_answer: "same remainder"
  difficulty: 2
  text: "The answer is {{same remainder}}."
  decoys:
  - "same size"
  replies:
  - piece: "same size"
    note: That is the claim that fails.
- key: another-new-case
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "What is 25 modulo 7?"
  answer: 4
  tolerance: 0
  reference_answer: "7 times 3 is 21, remainder 4."
  difficulty: 2
- key: first
  concept: modular-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "End check. What is 25 modulo 7?"
  answer: 4
  tolerance: 0
  reference_answer: "7 times 3 is 21, remainder 4."
  difficulty: 2
- key: reason
  concept: modular-arithmetic
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: "Which pair is the same modulo 12?"
  options:
  - text: "Same remainder"
    correct: true
  - text: "Different remainders"
    note: That is the claim that fails.
  reference_answer: "Same remainder"
  difficulty: 2
- key: elsewhere
  concept: modular-arithmetic
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. What is 25 modulo 7?"
  answer: 4
  tolerance: 0
  reference_answer: "7 times 3 is 21, remainder 4."
  difficulty: 2
- key: count
  concept: modular-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "What is 17 modulo 12?"
  reference_answer: See the rule.
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{5}}"
- key: sequence
  concept: modular-arithmetic
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Divide by the modulus
  - Keep the remainder
  - Compare remainders
  reference_answer: Follow the steps in order.
  difficulty: 2
  stage: apply
---
## Modular arithmetic {#prediction}
<!-- locator: Modular arithmetic -->
<!-- concept: modular-arithmetic -->
<!-- short -->

An AI says 17 and 5 are different, so they cannot be the same hour. What clock makes them the same?

### Try it
An AI says 17 and 5 are different, so they cannot be the same hour. What clock makes them the same?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: modular-arithmetic -->
<!-- short -->

Two numbers are the same modulo n when they leave the same remainder. On a 12-hour clock, 17 and 5 are the same hour.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: modular-arithmetic -->
<!-- short -->

**An AI says equal remainders mean the numbers are equal. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Two numbers are the same modulo n when they leave the same remainder. On a 12-hour clock, 17 and 5 are the same hour.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
When would this rule fail on a case the lesson did not show?

## Modular arithmetic {#read}
<!-- locator: Full text -->

**An AI says 17 and 5 are different, so they cannot be the same hour. What clock makes them the same?** Two numbers are the same modulo n when they leave the same remainder. On a 12-hour clock, 17 and 5 are the same hour.

An AI says equal remainders mean the numbers are equal. Which step fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
