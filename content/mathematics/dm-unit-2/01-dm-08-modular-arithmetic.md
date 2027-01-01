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
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Divide by the modulus
  - Keep the remainder
  - Compare remainders
  reference_answer: Divide by the modulus → Keep the remainder → Compare remainders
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
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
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
    note: "An AI says equal remainders mean the numbers are equal. Which step fails?"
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
    note: "An AI says equal remainders mean the numbers are equal. Which step fails?"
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
  format: choice
  case_of: trace
  prompt: "A clock reads 17. On a 12-hour face, which hour is that?"
  reference_answer: "5"
  difficulty: 2
  options:
  - text: "5"
    correct: true
  - text: "17"
    note: "An AI says equal remainders mean the numbers are equal. Which step fails?"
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
  format: numeric
  case_of: repair
  prompt: "A repaired count. What is 25 modulo 7?"
  answer: 4
  tolerance: 0
  reference_answer: "7 times 3 is 21, remainder 4."
  difficulty: 2
- key: another-decision
  concept: modular-arithmetic
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. What is 25 modulo 7?"
  answer: 4
  tolerance: 0
  reference_answer: "7 times 3 is 21, remainder 4."
  difficulty: 2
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
- key: count
  concept: modular-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "What is 17 modulo 12?"
  reference_answer: "12 goes into 17 once, remainder 5."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{5}}"
- key: reason
  concept: modular-arithmetic
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which pair is the same modulo 12?"
  reference_answer: "The slot is the remainder."
  difficulty: 2
  format: choice
  options:
  - text: "Same remainder"
    correct: true
  - text: "Different remainders"
    note: "The slot is the remainder."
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
- key: first
  concept: modular-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  prompt: "Buses leave every 12 minutes. A clock reads 50 minutes past the hour. Which slot is that?"
  reference_answer: "The slot is the remainder."
  difficulty: 2
  format: choice
  options:
  - text: "50 modulo 12"
    correct: true
  - text: "50 plus 12"
    note: "The slot is the remainder."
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
  reference_answer: Divide by the modulus → Keep the remainder → Compare remainders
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
Equal remainders mean the same slot, not the same number.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What modulus would make 17 and 5 different hours?

## Modular arithmetic {#read}
<!-- locator: Full text -->

**An AI says 17 and 5 are different, so they cannot be the same hour. What clock makes them the same?** Two numbers are the same modulo n when they leave the same remainder. On a 12-hour clock, 17 and 5 are the same hour.

1. Divide by the modulus
2. Keep the remainder
3. Compare remainders

**What is 17 modulo 12?** 12 goes into 17 once, remainder 5.

Equal remainders mean the same slot, not the same number.

**When are two times the same hour?** same remainder

### Compare the outcomes
17 and 5 look different. On a 12-hour clock they are the same hour, because both leave remainder 5.

**Watch for this mistake.** An AI says equal remainders mean the numbers are equal. Which step fails?

**Think back.** What modulus would make 17 and 5 different hours?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
